export function Search() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <input
        type="text"
        className="w-full px-5 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500"
        placeholder="Search puppies..."
      />
    </div>
  );
}

