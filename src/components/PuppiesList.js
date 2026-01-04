import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PuppyCard } from "./PuppyCard";
export function PuppiesList({ puppies }) {
    return (_jsxs("div", { className: "bg-white rounded-xl shadow-lg p-5 mb-8", children: [_jsx("h2", { className: "text-2xl font-semibold mb-5 text-gray-800", children: "All Puppies" }), _jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6", children: puppies.map((puppy) => (_jsx(PuppyCard, { puppy: puppy }, puppy.id))) })] }));
}
