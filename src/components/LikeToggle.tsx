import { Heart } from 'lucide-react';

type LikeToggleProps = {
  id: number;
  isLiked: boolean;
  onToggle: (id: number) => void;
};

export function LikeToggle({ id, isLiked, onToggle }: LikeToggleProps) {
  return (
    <button
      onClick={() => onToggle(id)}
      className="transition-all hover:scale-110 active:scale-95"
      aria-label={isLiked ? 'Remove from shortlist' : 'Add to shortlist'}
    >
      <Heart
        className={
          isLiked
            ? "fill-pink-500 stroke-none text-pink-500"
            : "fill-none stroke-slate-200 hover:stroke-slate-300"
        }
        size={24}
      />
    </button>
  );
}

