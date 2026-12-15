"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { ImageLightbox } from "@/components/site/image-lightbox";

interface PublicationFigureProps {
  src: string;
  /** Publication title, used for the alt text and the enlarged view's caption. */
  title: string;
}

/**
 * Figure on a publication page. The box is always 4:3; the whole figure is
 * fitted inside it (never cropped). Clicking it opens the full-screen view.
 */
export function PublicationFigure({ src, title }: PublicationFigureProps) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="w-full md:w-[300px] shrink-0">
      <button
        type="button"
        onClick={() => setZoomed(true)}
        aria-label={`Enlarge figure: ${title}`}
        className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
      >
        <Image
          src={src}
          alt={`Figure from ${title}`}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-[#14161B]/55 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
          <Expand size={16} strokeWidth={1.75} />
        </span>
      </button>

      <ImageLightbox
        src={zoomed ? src : null}
        caption={title}
        onClose={() => setZoomed(false)}
      />
    </div>
  );
}
