import { Search } from "./Search.jsx";
import { ShortList } from "./ShortList.jsx";
import { PuppiesList } from "./PuppiesList";
import { NewPuppyForm } from "./NewPuppyForm.jsx";

export function Main({ puppies }) {
  return (
    <main>
      <Search />
      <ShortList />
      <PuppiesList puppies={puppies} />
      <NewPuppyForm />
    </main>
  );
}

