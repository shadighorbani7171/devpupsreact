import { useMemo, useCallback } from "react";
import type { Puppy } from "../data/puppies";
import { PuppyCard } from "./PuppyCard";
import { useLiked } from "../context/LikedContext";

type ShortListProps = {
  puppies: Puppy[];
};

export function ShortList({ puppies }: ShortListProps) {
  const { liked, setLiked } = useLiked();
  
  // Convert array to Set for O(1) lookup performance
  const likedSet = useMemo(() => new Set(liked), [liked]);
  
  // Memoized toggle handler to prevent unnecessary re-renders
  const handleToggle = useCallback(
    (id: number) => {
      if (likedSet.has(id)) {
        setLiked(liked.filter((pupId) => pupId !== id));
      } else {
        setLiked([...liked, id]);
      }
    },
    [liked, likedSet, setLiked]
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Shortlist</h2>
      {puppies.length === 0 ? (
        <div className="col-span-full text-center py-10 text-gray-400 italic">
          No puppies in shortlist yet
        </div>
      ) : (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {puppies.map((puppy) => (
            <PuppyCard
              key={puppy.id}
              puppy={puppy}
              isLiked={likedSet.has(puppy.id)}
              onToggle={handleToggle}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

