import { SEO } from "@/components/SEO";
import { PageHero, PageShell, Sheet } from "@/components/page";
import {
  AI_CONNECTOR_INTRO,
  AI_CONNECTOR_PATH,
  AI_CONNECTOR_SECTIONS,
  AI_CONNECTOR_TITLE,
} from "@shared/aiConnectorDocs";

export default function AiConnectorPage() {
  return (
    <PageShell
      seo={
        <SEO
          title="AI Connector | Costa Brava Rent a Boat"
          description="Connect Claude or another AI assistant to our boats, prices and live availability in Blanes, Costa Brava. Read-only, free, no account needed."
          canonical={`https://www.costabravarentaboat.com${AI_CONNECTOR_PATH}`}
        />
      }
      progress={false}
    >
      <PageHero variant="panel" title={AI_CONNECTOR_TITLE} subtitle={AI_CONNECTOR_INTRO} />
      <Sheet tone="background" next="footer">
        <div className="container mx-auto max-w-3xl px-4">
          {AI_CONNECTOR_SECTIONS.map(s => (
            <section key={s.title} className="mb-12">
              <h2 className="font-display text-h2 font-semibold tracking-tight">{s.title}</h2>
              {s.paragraphs?.map(p => (
                <p key={p} className="mt-3 text-foreground/80">
                  {p}
                </p>
              ))}
              {s.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
                  {s.items.map(i => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
              {s.code && (
                <code className="mt-4 block select-all break-all rounded-lg bg-muted px-4 py-3 text-sm">
                  {s.code}
                </code>
              )}
              {s.title === "Privacy" && (
                <a className="mt-3 inline-block underline" href="/en/privacy-policy">
                  Privacy policy
                </a>
              )}
            </section>
          ))}
        </div>
      </Sheet>
    </PageShell>
  );
}
