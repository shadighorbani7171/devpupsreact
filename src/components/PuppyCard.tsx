import type { Puppy } from "../data/puppies";

type PuppyCardProps = {
  puppy: Puppy;
};

export function PuppyCard({ puppy }: PuppyCardProps) {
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
        <svg
          className={
            puppy.id === 2
              ? "fill-pink-500 stroke-none"
              : "fill-none stroke-slate-200 hover:stroke-slate-300"
          }
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </div>
    </li>
  );
}

