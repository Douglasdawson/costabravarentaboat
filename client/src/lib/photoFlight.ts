/**
 * A photo that travels between two boxes (card -> quick view, gallery -> full screen). Only transform and clip-path
 * move: the photo is laid out at its final size and starts scaled and cropped to the box it comes from.
 */
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
export const FLIGHT_IN = 460;
export const FLIGHT_OUT = 380;

/** The frame in which `photo` (its final box) looks like the cropped `box`. `focusY` is the box's object-position. */
export function croppedTo(photo: DOMRect, box: DOMRect, radius: number, focusY = 0.5): Keyframe {
  const s = Math.max(box.width / photo.width, box.height / photo.height);
  const extraX = Math.max(0, photo.width - box.width / s);
  const extraY = Math.max(0, photo.height - box.height / s);
  const middle = photo.top + extraY * focusY + (photo.height - extraY) / 2;
  const x = box.left + box.width / 2 - (photo.left + photo.width / 2);
  const centre = photo.top + photo.height / 2;
  const y = box.top + box.height / 2 - (centre + (middle - centre) * s);
  return {
    transform: `translate(${x}px, ${y}px) scale(${s})`,
    clipPath: `inset(${extraY * focusY}px ${extraX / 2}px ${extraY * (1 - focusY)}px round ${radius / s}px)`,
  };
}

export const uncropped = (radius = 0): Keyframe => ({
  transform: "none",
  clipPath: `inset(0px 0px 0px round ${radius}px)`,
});

export const radiusOf = (el: Element): number =>
  parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;

export const onScreen = (r: DOMRect): boolean =>
  r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;

/**
 * Flies a copy of the photo inside `box` (already loaded) to or from `photo` while both originals hide.
 * Returns how to cut it short.
 */
export function flyCopy(
  photo: HTMLImageElement,
  box: HTMLElement,
  { back = false, focusY = 0.5 }: { back?: boolean; focusY?: number } = {}
): () => void {
  const to = photo.getBoundingClientRect();
  const from = box.getBoundingClientRect();
  if (!onScreen(from) || !onScreen(to)) return () => {};
  const copy = document.createElement("img");
  const source = box.querySelector("img") ?? photo;
  copy.src = source.currentSrc || source.src;
  copy.alt = "";
  copy.setAttribute("aria-hidden", "true");
  copy.style.cssText = `position:fixed;z-index:400;pointer-events:none;max-width:none;object-fit:cover;left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px`;
  document.body.append(copy);
  photo.style.visibility = "hidden";
  box.style.visibility = "hidden";
  const frames = [croppedTo(to, from, radiusOf(box), focusY), uncropped()];
  copy.animate(back ? frames.reverse() : frames, {
    duration: back ? FLIGHT_OUT : FLIGHT_IN,
    easing: EASE,
    fill: "forwards",
  }).onfinish = () => land();
  let done = false;
  const land = () => {
    if (done) return;
    done = true;
    photo.style.visibility = "";
    box.style.visibility = "";
    // The photo underneath may have softened edges or still be decoding: dissolve instead of popping.
    copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" });
    window.setTimeout(() => copy.remove(), 140);
  };
  // A tab sent to the background can leave the animation waiting.
  window.setTimeout(land, 900);
  return land;
}
