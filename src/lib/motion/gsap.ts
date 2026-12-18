import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Wait for images to be decoded so pinned layouts measure correctly. */
export const preloadImages = (srcs: string[]) =>
  Promise.all(
    srcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.src = src;
          const done = () => resolve();
          if (img.decode) img.decode().then(done, done);
          else {
            img.onload = done;
            img.onerror = done;
          }
        }),
    ),
  );
