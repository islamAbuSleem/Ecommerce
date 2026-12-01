"use client";

import { FormSection } from "./FormSection";
import { MAX_NAME_LENGTH, PRODUCT_CATEGORIES } from "./productFormConfig";

type Props = {
  name: string;
  category: string;
  description: string;
  errors: { name?: string; category?: string; description?: string };
  disabled: boolean;
  onName: (value: string) => void;
  onCategory: (value: string) => void;
  onDescription: (value: string) => void;
};

export const ESSENTIALS_ERROR_IDS = {
  name: "product-name-error",
  category: "product-category-error",
  description: "product-description-error",
} as const;

export function EssentialsSection({
  name,
  category,
  description,
  errors,
  disabled,
  onName,
  onCategory,
  onDescription,
}: Props) {
  return (
    <FormSection
      id="section-essentials"
      icon="description"
      title="Product details"
      description="The name, category and description buyers see on the listing."
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="product-name" className="text-label-sm text-text-secondary">
            Product title
          </label>
          <span className="text-caption text-steel tabular-nums">
            {name.length} / {MAX_NAME_LENGTH}
          </span>
        </div>
        <input
          id="product-name"
          type="text"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(e) => onName(e.target.value)}
          disabled={disabled}
          placeholder="e.g. Walnut desk organizer"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? ESSENTIALS_ERROR_IDS.name : undefined}
          className="h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-body-md text-ink transition-colors placeholder:text-text-muted focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-paper-warm"
        />
        {errors.name && (
          <span id={ESSENTIALS_ERROR_IDS.name} role="alert" className="text-caption text-error">
            {errors.name}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="product-category" className="text-label-sm text-text-secondary">
          Marketplace category
        </label>
        <select
          id="product-category"
          value={category}
          onChange={(e) => onCategory(e.target.value)}
          disabled={disabled}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? ESSENTIALS_ERROR_IDS.category : undefined}
          className="h-11 w-full cursor-pointer rounded-lg border border-line bg-surface px-3.5 text-body-md text-ink transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-paper-warm"
        >
          <option value="">Choose a category</option>
          {PRODUCT_CATEGORIES.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <span id={ESSENTIALS_ERROR_IDS.category} role="alert" className="text-caption text-error">
            {errors.category}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="product-description" className="text-label-sm text-text-secondary">
            Product description
          </label>
          <span className="text-caption text-steel">Plain text</span>
        </div>
        <textarea
          id="product-description"
          rows={5}
          value={description}
          onChange={(e) => onDescription(e.target.value)}
          disabled={disabled}
          placeholder="Materials, dimensions, condition and anything else the buyer should know."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? ESSENTIALS_ERROR_IDS.description : undefined}
          className="w-full resize-y rounded-lg border border-line bg-surface p-3.5 text-body-md leading-relaxed text-ink transition-colors placeholder:text-text-muted focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-paper-warm"
        />
        {errors.description && (
          <span
            id={ESSENTIALS_ERROR_IDS.description}
            role="alert"
            className="text-caption text-error"
          >
            {errors.description}
          </span>
        )}
      </div>
    </FormSection>
  );
}
