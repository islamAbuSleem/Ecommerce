import { Icon } from "@/components/ui/components/Icon";

export function RatingStars({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon
          key={i}
          size="sm"
          filled={i < Math.round(value)}
          className={i < Math.round(value) ? "text-accent" : "text-line"}
        >
          star
        </Icon>
      ))}
    </span>
  );
}
