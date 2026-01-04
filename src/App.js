import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PageWrapper } from "./components/PageWrapper.jsx";
import { Container } from "./components/Container.jsx";
import { Header } from "./components/Header.jsx";
import { Main } from "./components/Main.jsx";
import { puppies } from "./data/puppies";
export function App() {
    return (_jsx(PageWrapper, { children: _jsxs(Container, { children: [_jsx(Header, {}), _jsx(Main, { puppies: puppies })] }) }));
}
