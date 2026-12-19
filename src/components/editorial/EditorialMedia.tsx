import Image from "next/image";
import { basePath } from "../../../site.config.mjs";

type EditorialMediaProps = {
  className?: string;
  alt: string;
  width: number;
  height: number;
  src: string;
  candidates: readonly { src: string; width: number }[];
  sizes: string;
  priority?: boolean;
};

export function EditorialMedia({ className, alt, width, height, src, candidates, sizes, priority = false }: EditorialMediaProps) {
  return (
    <picture className={className}>
      <source sizes={sizes} srcSet={candidates.map(({ src, width }) => `${basePath}${src} ${width}w`).join(", ")} />
      <Image
        src={`${basePath}${src}`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        unoptimized
      />
    </picture>
  );
}
