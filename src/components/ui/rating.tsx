import { Star } from "lucide-react";

// Darker stroke keeps the star outline at 3:1+ on light cards.
export const STAR = "fill-amber-500 stroke-amber-700 dark:fill-yellow-300 dark:stroke-yellow-300";

export default function Rating({ movie }: { movie: { vote_average: number } }) {
  return (
    <div className="flex items-center gap-x-1">
      <Star className={`size-4 ${STAR}`} aria-hidden />
      <div className="font-medium">
        <span className="text-foreground text-sm">
          {typeof movie.vote_average === "number" ? movie.vote_average.toFixed(1) : "N/A"}
        </span>
        <span className="text-muted-foreground text-xs">/10</span>
      </div>
    </div>
  );
}
