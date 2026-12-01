"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WishlistButton } from "@/components/products/components/WishlistButton";
import { Icon } from "@/components/ui/components/Icon";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shareFailed, setShareFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = images[selected] ?? images[0];

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const openZoom = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  const closeZoom = () => dialogRef.current?.close();

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setShareFailed(false);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setShareFailed(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setShareFailed(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-warm">
        {current ? (
          <button
            type="button"
            onClick={openZoom}
            aria-label="Zoom product image"
            className="absolute inset-0 h-full w-full cursor-zoom-in"
          >
            <Image
              src={current}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </button>
        ) : (
          <span className="flex flex-col items-center gap-1.5 py-16 text-caption text-steel">
            <Icon size="lg">image</Icon>
            No image available
          </span>
        )}

        <div className="pointer-events-none absolute inset-x-2 top-2 z-10 flex items-start justify-between lg:hidden">
          <button
            type="button"
            onClick={share}
            aria-label="Share this product"
            title="Copy product link"
            className="pointer-events-auto flex h-11 items-center gap-1 rounded-full border border-line bg-paper-bright pr-2.5 pl-2 text-caption font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon size="sm">{copied ? "check" : "share"}</Icon>
            <span aria-live="polite">{copied ? "Copied" : shareFailed ? "Failed" : "Share"}</span>
          </button>
          <span aria-hidden="true" className="h-11 w-11" />
        </div>
        <div className="lg:hidden">
          <WishlistButton />
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Product images">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              aria-current={selected === i ? "true" : undefined}
              aria-label={`View image ${i + 1}`}
              onClick={() => setSelected(i)}
              className={`relative aspect-square overflow-hidden rounded-lg border bg-paper-warm transition-colors ${
                selected === i ? "border-accent" : "border-line hover:border-accent"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="25vw" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${name} enlarged view`}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeZoom();
        }}
        className="relative rounded-xl border border-line bg-paper-bright p-3 backdrop:bg-ink/70"
      >
        <div className="relative aspect-square w-[min(88vw,640px)] overflow-hidden rounded-lg bg-paper-warm">
          {current ? (
            <Image
              src={current}
              alt={name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 88vw, 640px"
            />
          ) : (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-caption text-steel">
              <Icon size="lg">image</Icon>
              No image available
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={closeZoom}
          aria-label="Close zoom"
          className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper-bright text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <Icon size="md">close</Icon>
        </button>
      </dialog>
    </div>
  );
}
