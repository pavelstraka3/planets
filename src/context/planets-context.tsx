"use client";
import {Planet} from "@/types/planet";
import {createContext, ReactNode, useContext, useEffect, useState} from "react";

type PlanetsContextType = {
  planets: Planet[],
  loading: boolean,
  error: string | null,
  currentPage: number,
  totalPages: number,
  fetchPlanets: (page: number) => void,
  refreshPlanets: () => void
}

const PlanetsContext = createContext<PlanetsContextType>({} as PlanetsContextType);

const PAGE_SIZE = 9;

export function PlanetsProvider({children}: Readonly<{children: ReactNode}>) {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchPlanets = async (page: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/planets?page=${page}&pageSize=${PAGE_SIZE}`);

      if (!response.ok) {
        setError("Failed to fetch planets");
      }

      const res = await response.json();

      setPlanets(res.data);
      setTotalPages(res.totalPages);
      setCurrentPage(res.currentPage);
    } catch (err) {
      setError("Failed to fetch planets");
    } finally {
      setLoading(false);
    }
  };

  const refreshPlanets = () => fetchPlanets(currentPage);

  useEffect(() => {
    refreshPlanets();
  }, [])

  return (
    <PlanetsContext.Provider value={{ planets, loading, error, currentPage, totalPages, fetchPlanets, refreshPlanets}}>
      {children}
    </PlanetsContext.Provider>
  );
};

export function usePlanets() {
  const context = useContext(PlanetsContext);
  if (context === undefined) {
    throw new Error('usePlanets must be used within a PlanetsProvider');
  }
  return context;
}
