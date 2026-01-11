import { Plus } from 'lucide-react';

export function NewPuppyForm() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
      <h2 className="text-2xl font-semibold mb-5 text-gray-800 flex items-center gap-2">
        <Plus size={28} className="text-indigo-500" />
        Add Puppy
      </h2>
      <form>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div className="flex flex-col">
            <label
              className="font-medium mb-2 text-gray-700 text-sm"
              htmlFor="puppyName"
            >
              Name
            </label>
            <input
              type="text"
              id="puppyName"
              className="px-4 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500 font-sans"
              placeholder="Enter puppy name"
            />
          </div>
          <div className="flex flex-col">
            <label
              className="font-medium mb-2 text-gray-700 text-sm"
              htmlFor="puppyBreed"
            >
              Breed
            </label>
            <input
              type="text"
              id="puppyBreed"
              className="px-4 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500 font-sans"
              placeholder="Enter breed"
            />
          </div>
          <div className="flex flex-col">
            <label
              className="font-medium mb-2 text-gray-700 text-sm"
              htmlFor="puppyAge"
            >
              Age (in human years)
            </label>
            <input
              type="number"
              id="puppyAge"
              className="px-4 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500 font-sans"
              placeholder="Enter age"
              min="0"
            />
          </div>
          <div className="flex flex-col">
            <label
              className="font-medium mb-2 text-gray-700 text-sm"
              htmlFor="puppyTrait"
            >
              Personality trait
            </label>
            <input
              type="text"
              id="puppyTrait"
              className="px-4 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500 font-sans"
              placeholder="Enter personality trait"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label
              className="font-medium mb-2 text-gray-700 text-sm"
              htmlFor="puppyImage"
            >
              Image URL
            </label>
            <input
              type="url"
              id="puppyImage"
              className="px-4 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500 font-sans"
              placeholder="Enter image URL (e.g., /images/dog-1.jpg)"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 text-base font-semibold rounded-lg cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Add puppy
        </button>
      </form>
    </div>
  );
}

