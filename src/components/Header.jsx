export function Header() {
  return (
    <header>
      <div className="h-16 flex items-center">
        <div className="text-4xl transition hover:-rotate-6 cursor-pointer">
          🐶
        </div>
        <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          DevPups
        </span>
      </div>
    </header>
  );
}

