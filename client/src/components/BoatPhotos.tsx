import { useMemo, useRef, useState } from "react";
import PhotoViewer from "@/components/PhotoViewer";
import { PhotoArrow, usePhotoTrack } from "@/components/PhotoTrack";
import { getBoatAltText } from "@/utils/boatImages";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";

/** Photos of the boat page: a row that follows the finger, thumbnails from `md`, and full screen on tap. */
export function BoatPhotos({
  photos,
  coverSrcSet,
  boatName,
}: {
  photos: string[];
  coverSrcSet?: string;
  boatName: string;
}) {
  const t = useTranslations();
  const [failed, setFailed] = useState<string[]>([]);
  const shown = useMemo(
    () => photos.filter(p => !failed.includes(p) || p === photos[0]),
    [photos, failed]
  );
  const { ref, index, onScroll, goTo, step } = usePhotoTrack(shown.length);
  const [open, setOpen] = useState(false);
  const opened = useRef(0);
  const many = shown.length > 1;
  const drop = (src: string) => setFailed(list => (list.includes(src) ? list : [...list, src]));
  const alt = (i: number) =>
    i === 0 ? getBoatAltText(boatName, 0) : `${boatName} (${i + 1}/${shown.length})`;

  return (
    <div data-photo-track>
      <div
        ref={ref}
        onScroll={onScroll}
        className="scrollbar-hide relative flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain rounded-[calc(13.33px*var(--rs,1))]"
      >
        {shown.map((src, i) => (
          // The press effect would sink the photo on every drag.
          <button
            key={src}
            type="button"
            data-no-effect
            onClick={() => {
              opened.current = i;
              setOpen(true);
            }}
            aria-label={`${t.boatDetail.imageAria} ${i + 1}`}
            className={cn(
              "aspect-[4/3] shrink-0 snap-start cursor-zoom-in overflow-hidden rounded-[calc(13.33px*var(--rs,1))] bg-muted last:snap-end focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cta",
              many ? "w-[90%]" : "w-full"
            )}
          >
            <img
              src={src}
              srcSet={i === 0 ? coverSrcSet || undefined : undefined}
              sizes="(max-width: 1023px) 90vw, 560px"
              alt={alt(i)}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => drop(src)}
              data-testid={i === 0 ? "img-boat-main" : undefined}
              className="h-full w-full rounded-[calc(13.33px*var(--rs,1))] object-cover"
            />
          </button>
        ))}
      </div>

      {many && (
        <div className="flex items-center justify-between gap-4 px-4 pt-3">
          <p className="text-sm tabular-nums text-muted-foreground md:sr-only" aria-live="polite">
            {index + 1} / {shown.length}
          </p>
          <div className="scrollbar-hide hidden gap-2 overflow-x-auto p-1 md:flex">
            {shown.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index}
                aria-label={`${t.boatDetail.imageAria} ${i + 1}`}
                data-testid={`button-thumbnail-${i}`}
                className={cn(
                  "h-12 w-16 shrink-0 overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta",
                  i === index ? "ring-2 ring-foreground" : "opacity-65 hover:opacity-100"
                )}
              >
                <img
                  src={src}
                  alt=""
                  width={64}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  onError={() => drop(src)}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2">
            <PhotoArrow
              dir={-1}
              label={t.photoLightbox.previous}
              end={index === 0}
              onClick={() => step(-1)}
            />
            <PhotoArrow
              dir={1}
              label={t.photoLightbox.next}
              end={index === shown.length - 1}
              onClick={() => step(1)}
            />
          </div>
        </div>
      )}

      <PhotoViewer
        photos={shown.map((src, i) => ({ src, alt: alt(i) }))}
        index={opened.current}
        open={open}
        onOpenChange={setOpen}
        onIndexChange={i => goTo(i, true)}
        getOrigin={i => ref.current?.children[i]?.querySelector("img") ?? null}
      />
    </div>
  );
}
