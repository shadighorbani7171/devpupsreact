import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Search } from "./Search.jsx";
import { ShortList } from "./ShortList.jsx";
import { PuppiesList } from "./PuppiesList";
import { NewPuppyForm } from "./NewPuppyForm.jsx";
export function Main({ puppies }) {
    return (_jsxs("main", { children: [_jsx(Search, {}), _jsx(ShortList, {}), _jsx(PuppiesList, { puppies: puppies }), _jsx(NewPuppyForm, {})] }));
}
