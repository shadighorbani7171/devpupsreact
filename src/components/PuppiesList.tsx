import type { Puppy } from "../data/puppies";
import { PuppyCard } from "./PuppyCard";

type PuppiesListProps = {
  puppies: Puppy[];
};

export function PuppiesList({ puppies }: PuppiesListProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <h2 className="text-2xl font-semibold mb-5 text-gray-800">All Puppies</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {puppies.map((puppy) => (
          <PuppyCard key={puppy.id} puppy={puppy} />
        ))}
      </ul>
    </div>
  );
}

