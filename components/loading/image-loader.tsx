"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ImageLoaderProps = ImageProps & {
  wrapperClassName?: string;
};

export function ImageLoader({
  wrapperClassName,
  className,
  alt,
  fill,
  priority,
  onLoad,
  onError,
  ...rest
}: ImageLoaderProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  return (
    <span
      className={cn(
        "image-loader",
        fill && "image-loader--fill",
        wrapperClassName,
      )}
      data-status={status}
    >
      {status === "loading" ? (
        <span className="image-loader__skeleton skeleton" aria-hidden="true" />
      ) : null}
      <Image
        {...rest}
        alt={alt}
        fill={fill}
        priority={priority}
        className={cn("image-loader__image", className)}
        onLoad={(event) => {
          setStatus("loaded");
          onLoad?.(event);
        }}
        onError={(event) => {
          setStatus("error");
          onError?.(event);
        }}
      />
    </span>
  );
}
