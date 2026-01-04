import { PageWrapper } from "./components/PageWrapper.jsx";
import { Container } from "./components/Container.jsx";
import { Header } from "./components/Header.jsx";
import { Main } from "./components/Main.jsx";
import { puppies } from "./data/puppies";

export function App() {
  return (
    <PageWrapper>
      {/* Max-width container */}
      <Container>
        <Header />
        <Main puppies={puppies} />
      </Container>
    </PageWrapper>
  );
}
