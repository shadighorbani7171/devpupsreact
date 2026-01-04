export function ShortList() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Shortlist</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        <div className="col-span-full text-center py-10 text-gray-400 italic">
          No puppies in shortlist yet
        </div>
      </div>
    </div>
  );
}

