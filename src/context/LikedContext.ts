import { createContext, useContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';

type LikedContextType = {
  liked: number[];
  setLiked: Dispatch<SetStateAction<number[]>>;
} | null;

export const LikedContext = createContext<LikedContextType>(null);

export function useLiked() {
  const context = useContext(LikedContext);
  if (!context) {
    throw new Error('useLiked must be used within a LikedContext.Provider');
  }
  return context;
}

