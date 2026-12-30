import PhotoViewer from "@/components/PhotoViewer";
import { trackGalleryViewed } from "@/utils/analytics";
import { useTranslations } from "@/lib/translations";

interface Photo {
  id: string;
  imageUrl: string;
  caption: string | null;
  customerName: string;
  boatName: string | null;
}

interface PhotoLightboxProps {
  photos: Photo[];
  initialIndex: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  getOrigin?: (index: number) => HTMLElement | null;
}

/** Customer photos in the full-screen viewer, with who took them. */
export default function PhotoLightbox({ photos, initialIndex, ...viewer }: PhotoLightboxProps) {
  const t = useTranslations();
  return (
    <PhotoViewer
      {...viewer}
      index={initialIndex}
      onIndexChange={i => trackGalleryViewed(photos[i]?.boatName || "", i)}
      photos={photos.map(photo => ({
        src: photo.imageUrl,
        alt:
          photo.caption ||
          t.photoLightbox.altFallback.replace("{name}", photo.customerName) +
            (photo.boatName ? ` - ${photo.boatName}` : ""),
        caption: (
          <>
            {photo.caption && <p className="mb-1 text-sm">{photo.caption}</p>}
            <p className="text-xs text-white/80">
              {photo.customerName}
              {photo.boatName && ` - ${photo.boatName}`}
            </p>
          </>
        ),
      }))}
    />
  );
}
