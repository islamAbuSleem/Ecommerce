import Link from "next/link";
import Image from "next/image";
import type { ProductCardProduct } from "./ProductCard";
import { StockBadge, stockChip } from "./StockBadge";
import { StatusBadge } from "./StatusBadge";
import { WishlistButton } from "./WishlistButton";
import { Icon } from "@/components/ui/components/Icon";

export function ProductImage({ product }: { product: ProductCardProduct }) {
  const detailHref = `/products/${product.id}`;
  const showStatus = product.status != null && product.status !== "active";

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-paper-warm">
      <Link href={detailHref} aria-label={product.name} className="absolute inset-0">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <span className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-caption text-steel">
            <Icon size="lg">image</Icon>
            No image
          </span>
        )}
      </Link>
      {(stockChip(product.stock) || showStatus) && (
        <div className="pointer-events-none absolute top-2 left-2 z-10 flex max-w-[calc(100%_-_3.5rem)] flex-wrap items-center gap-1">
          <StockBadge stock={product.stock} />
          {showStatus && product.status && <StatusBadge status={product.status} />}
        </div>
      )}
      <WishlistButton />
    </div>
  );
}
