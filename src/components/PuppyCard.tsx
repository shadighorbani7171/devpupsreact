import { memo } from "react";
import type { Puppy } from "../data/puppies";
import { LikeToggle } from "./LikeToggle";

type PuppyCardProps = {
  puppy: Puppy;
  isLiked: boolean;
  onToggle: (id: number) => void;
};

function PuppyCardComponent({ puppy, isLiked, onToggle }: PuppyCardProps) {
  return (
    <li className="bg-gray-50 rounded-lg overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
      <img
        src={puppy.imagePath}
        alt={puppy.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="font-semibold text-lg text-gray-800 mb-1">
          {puppy.name}
        </div>
        <div className="text-sm text-gray-600 mb-2">{puppy.trait}</div>
        <LikeToggle id={puppy.id} isLiked={isLiked} onToggle={onToggle} />
      </div>
    </li>
  );
}

// Memoize to prevent re-renders when props haven't changed
export const PuppyCard = memo(PuppyCardComponent);

