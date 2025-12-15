import { createContext, ReactNode, useContext, useState } from "react";

export interface DropContextValue {
  dropIndex: number | null;
  setDropIndex: (index: number | null) => void;
}

const DropContext = createContext<DropContextValue | undefined>(undefined);

export function DropProvider({ children }: { children: ReactNode }) {
  const [dropIndex, setDropIndex] = useState<number | null>(null);

  return (
    <DropContext.Provider value={{ dropIndex, setDropIndex }}>
      {children}
    </DropContext.Provider>
  );
}

export function useDropContext(): DropContextValue {
  const ctx = useContext(DropContext);
  if (!ctx) {
    throw new Error("useDropContext must be used inside <DropProvider>");
  }
  return ctx;
}
