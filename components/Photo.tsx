import Image from "next/image";
import type { Photo as PhotoT } from "@/lib/images";

/** Photo with rounded corners. The image drifts slightly as you scroll (see Motion: data-parallax). */
export default function Photo({
  photo,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  parallax = true,
  children,
}: {
  photo: PhotoT;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  preload?: boolean;
  /** @deprecated no longer used */
  tint?: boolean;
  parallax?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-surface-2 ${className}`}>
      <div className={`absolute inset-x-0 ${parallax ? "-top-[8%] -bottom-[8%]" : "inset-y-0"}`} data-parallax={parallax ? "0.12" : undefined}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} quality={85} className={`object-cover ${imgClassName}`} />
      </div>
      {children}
    </div>
  );
}
