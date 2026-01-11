import { useMemo, useCallback } from "react";
import type { Puppy } from "../data/puppies";
import { PuppyCard } from "./PuppyCard";
import { useLiked } from "../context/LikedContext";

type PuppiesListProps = {
  puppies: Puppy[];
  searchQuery: string;
};

export function PuppiesList({ puppies, searchQuery }: PuppiesListProps) {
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

  // Filter puppies based on search query (case-insensitive)
  const filteredPuppies = useMemo(
    () =>
      puppies.filter((puppy) =>
        puppy.trait.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [puppies, searchQuery]
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <h2 className="text-2xl font-semibold mb-5 text-gray-800">All Puppies</h2>
      {filteredPuppies.length === 0 ? (
        <div className="text-center py-10 text-gray-400 italic">
          No puppies found matching "{searchQuery}"
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredPuppies.map((puppy) => (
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

