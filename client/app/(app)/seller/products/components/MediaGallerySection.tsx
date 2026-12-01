"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/components/Icon";
import { FormSection } from "./FormSection";
import { MAX_IMAGES } from "./productFormConfig";

type Props = {
  images: string[];
  draftUrl: string;
  draftError?: string;
  listError?: string;
  disabled: boolean;
  onDraftChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
};

export const MEDIA_ERROR_IDS = {
  draft: "image-url-error",
  list: "image-list-error",
} as const;

export function MediaGallerySection({
  images,
  draftUrl,
  draftError,
  listError,
  disabled,
  onDraftChange,
  onAdd,
  onRemove,
}: Props) {
  const cover = images[0];
  const thumbs = images.slice(1);
  const full = images.length >= MAX_IMAGES;

  return (
    <FormSection
      id="section-media"
      icon="photo_library"
      title="Product images"
      description="Add hosted image URLs. The first image is the cover shown in the catalog. Direct file uploads aren't available yet."
      aside={
        <span className="rounded-full bg-accent-light px-2.5 py-1 text-xs font-semibold text-accent-dark tabular-nums">
          {images.length} / {MAX_IMAGES}
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-paper-warm sm:col-span-2 sm:aspect-square">
          {cover ? (
            <>
              <Image
                src={cover}
                alt="Cover image"
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 44vw"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-paper-bright">
                <Icon size="xs" filled>
                  star
                </Icon>
                Cover image
              </span>
              <button
                type="button"
                onClick={() => onRemove(0)}
                disabled={disabled}
                aria-label="Remove cover image"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-error transition-transform active:scale-95 disabled:cursor-not-allowed"
              >
                <Icon size="sm">delete</Icon>
              </button>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-caption text-steel">
              <Icon size="lg">image</Icon>
              No cover image yet
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {thumbs.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="relative aspect-video overflow-hidden rounded-xl border border-line bg-paper-warm sm:aspect-square"
            >
              <Image
                src={src}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 18vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => onRemove(index + 1)}
                disabled={disabled}
                aria-label={`Remove image ${index + 2}`}
                className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-error disabled:cursor-not-allowed"
              >
                <Icon size="xs">close</Icon>
              </button>
            </div>
          ))}

          <div
            aria-disabled="true"
            title="Direct uploads are unavailable — paste an image URL instead"
            className="flex cursor-not-allowed flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line bg-paper-warm p-4 text-center"
          >
            <Icon size="lg" className="text-steel">
              add_a_photo
            </Icon>
            <span className="text-label-sm text-steel">Upload unavailable</span>
            <span className="text-caption text-text-muted">Use an image URL</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label htmlFor="image-url" className="text-label-sm text-text-secondary">
              Image URL
            </label>
            <input
              id="image-url"
              type="url"
              inputMode="url"
              value={draftUrl}
              onChange={(e) => onDraftChange(e.target.value)}
              disabled={disabled || full}
              placeholder="https://example.com/photo.jpg"
              aria-invalid={Boolean(draftError)}
              aria-describedby={draftError ? MEDIA_ERROR_IDS.draft : undefined}
              className="mt-1 h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-body-md text-ink transition-colors placeholder:text-text-muted focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-paper-warm"
            />
          </div>
          <button
            type="button"
            onClick={onAdd}
            disabled={disabled || full}
            className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-accent px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon size="sm">add</Icon>
            Add
          </button>
        </div>
        {draftError && (
          <p id={MEDIA_ERROR_IDS.draft} role="alert" className="text-caption text-error">
            {draftError}
          </p>
        )}
        {listError && (
          <p id={MEDIA_ERROR_IDS.list} role="alert" className="text-caption text-error">
            {listError}
          </p>
        )}
        {full && (
          <p className="text-caption text-text-muted">
            {MAX_IMAGES} images is the maximum. Remove one before adding another.
          </p>
        )}
      </div>
    </FormSection>
  );
}
