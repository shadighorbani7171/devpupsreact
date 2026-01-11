import { useState, useMemo } from "react";
import { Search } from "./Search";
import { ShortList } from "./ShortList";
import { PuppiesList } from "./PuppiesList";
import { NewPuppyForm } from "./NewPuppyForm.jsx";
import type { Puppy } from "../data/puppies";
import { useLiked } from "../context/LikedContext";

type MainProps = {
  puppies: Puppy[];
};

export function Main({ puppies }: MainProps) {
  const { liked } = useLiked();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Convert array to Set for O(1) lookup performance
  const likedSet = useMemo(() => new Set(liked), [liked]);
  
  // Memoize filtered list to prevent recalculation on every render
  const shortlistedPuppies = useMemo(
    () => puppies.filter((puppy) => likedSet.has(puppy.id)),
    [puppies, likedSet]
  );

  return (
    <main>
      <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ShortList puppies={shortlistedPuppies} />
      <PuppiesList puppies={puppies} searchQuery={searchQuery} />
      <NewPuppyForm />
    </main>
  );
}

