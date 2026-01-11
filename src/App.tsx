import { useState, useEffect } from "react";
import { PageWrapper } from "./components/PageWrapper.jsx";
import { Container } from "./components/Container.jsx";
import { Header } from "./components/Header.jsx";
import { Main } from "./components/Main";
import { puppies } from "./data/puppies";
import { LikedContext } from "./context/LikedContext";

const STORAGE_KEY = "devpups-liked-puppies";

// Helper function to load from localStorage
function loadLikedPuppies(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as number[];
    }
  } catch (error) {
    console.error("Error loading liked puppies from localStorage:", error);
  }
  // Default: no puppies liked (empty array)
  return [];
}

// Helper function to save to localStorage
function saveLikedPuppies(likedPuppies: number[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedPuppies));
  } catch (error) {
    console.error("Error saving liked puppies to localStorage:", error);
  }
}

export function App() {
  // Initialize from localStorage or default to empty (no puppies liked)
  const [liked, setLiked] = useState<number[]>(() => loadLikedPuppies());

  // Save to localStorage whenever liked changes
  useEffect(() => {
    saveLikedPuppies(liked);
  }, [liked]);

  return (
    <LikedContext.Provider value={{ liked, setLiked }}>
      <PageWrapper>
        {/* Max-width container */}
        <Container>
          <Header />
          <Main puppies={puppies} />
        </Container>
      </PageWrapper>
    </LikedContext.Provider>
  );
}

