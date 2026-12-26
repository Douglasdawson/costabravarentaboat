import { crmPost } from "./crmBridge";
import { logger } from "./logger";
import { SHOP_PRODUCTS, type ShopColor } from "@shared/shopData";

// Stock bridge to the operational CRM (NauticFlow), where the physical merch
// inventory is counted. `merch_movimientos` there is the append-only ledger
// (entrada / venta / ajuste) and `merch_articulos` the catalogue; the web shop
// only ever mirrored a seeded number, so the two drifted the moment Laura sold
// a tee over the counter.
//
// Direction of truth:
//   CRM  -> web   stock is pulled into `shop_variants.stock` (see storage/shop.ts)
//   web  -> CRM   an online sale is written back as a `venta` movement, so the
//                 next pull already accounts for it (no double counting).
//
// Over HTTP (server/puente-web.ts in the nauticflow repo). The only write is an online
// sale, and the CRM records each order reference once.

/**
 * CRM article name per shop colour. The CRM uses the supplier's (KTK Shirts)
 * codes: AM = amarillo -> butter, DN -> navy, RB = royal blue -> tote bag.
 * If Laura renames an article in the CRM, fix it here: an unmatched SKU is
 * skipped (stock left as-is), never zeroed.
 */
const CRM_ARTICLE_NAME: Record<ShopColor, string> = {
  butter: "Camiseta Oversize Boxy AM",
  navy: "Camiseta Oversize Boxy DN",
  royal: "Bolsa Mountain RB",
};

/** Size label the CRM uses for a product without sizes (the tote). */
const CRM_ONE_SIZE = "Única";

export interface CrmArticleKey {
  nombre: string;
  talla: string;
}

/** (nombre, talla) identifying a SKU in the CRM, or null if the colour is unmapped. */
export function crmArticleForSku(sku: string): CrmArticleKey | null {
  for (const product of SHOP_PRODUCTS) {
    const variant = product.variants.find((v) => v.sku === sku);
    if (!variant) continue;
    const nombre = CRM_ARTICLE_NAME[variant.color];
    if (!nombre) return null;
    return { nombre, talla: variant.size ?? CRM_ONE_SIZE };
  }
  return null;
}

const keyOf = (nombre: string, talla: string) => `${nombre}||${talla}`;

/**
 * Live stock per SKU as counted by the CRM ledger.
 * A deactivated article reports 0 (so deactivating it in the CRM empties the
 * web shelf too). SKUs with no CRM article are absent from the map: the caller
 * must leave those alone rather than assume zero.
 * Returns null when the bridge is not configured or the CRM is unreachable.
 */
export async function fetchCrmMerchStock(): Promise<Map<string, number> | null> {
  try {
    const { articulos } = await crmPost<{ articulos: Array<CrmArticleKey & { activo: boolean; stock: number }> }>("/api/puente-web/merch-stock");
    const byArticle = new Map(articulos.map((a) => [keyOf(a.nombre, a.talla), a.activo ? Math.max(0, a.stock) : 0]));

    const bySku = new Map<string, number>();
    for (const product of SHOP_PRODUCTS) {
      for (const variant of product.variants) {
        const article = crmArticleForSku(variant.sku);
        if (!article) continue;
        const stock = byArticle.get(keyOf(article.nombre, article.talla));
        if (stock === undefined) {
          logger.warn("[crmdamar] merch article not found for SKU", {
            sku: variant.sku,
            ...article,
          });
          continue;
        }
        bySku.set(variant.sku, stock);
      }
    }
    return bySku;
  } catch (error) {
    logger.warn("[crmdamar] merch stock query error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

export interface CrmSaleLine {
  sku: string;
  quantity: number;
  unitPriceCents: number;
}

/**
 * Record an online sale in the CRM ledger, one `venta` movement per line, at
 * the price actually charged online (which is what the profit split with Laura
 * is computed from, so never the CRM's counter price).
 *
 * Called once per order thanks to markOrderPaid's pending -> paid guard; a
 * redelivered Stripe webhook does not reach this. Retried, because a lost sale leaves
 * the counter stock wrong for good; repeating is safe, the CRM records an order once.
 * A final failure is logged, never thrown: the customer has already paid.
 */
export async function pushCrmMerchSale(
  lines: CrmSaleLine[],
  reference: string,
): Promise<void> {
  const lineas = lines.flatMap(({ sku, quantity, unitPriceCents }) => {
    const article = crmArticleForSku(sku);
    if (!article) logger.warn("[crm] no CRM article mapped for sold SKU", { sku, reference });
    return article ? [{ ...article, cantidad: quantity, precio: unitPriceCents / 100 }] : [];
  });
  if (lineas.length === 0) return;

  for (let attempt = 1; ; attempt++) {
    try {
      const { sinArticulo } = await crmPost<{ sinArticulo: string[] }>("/api/puente-web/merch-venta", { pedido: reference, lineas });
      if (sinArticulo.length) logger.warn("[crm] merch article not found, sale not recorded", { reference, sinArticulo });
      return;
    } catch (error) {
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, attempt * 2000));
        continue;
      }
      logger.error("[crm] failed to record online sale in CRM ledger", {
        reference,
        lineas,
        error: error instanceof Error ? error.message : String(error),
      });
      return;
    }
  }
}
