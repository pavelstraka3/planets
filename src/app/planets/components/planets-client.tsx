"use client";
import React from 'react';
import {usePlanets} from "@/context/planets-context";
import Button from "@/components/button";

function PlanetsClient() {
  const {planets, loading, error, refreshPlanets, currentPage, fetchPlanets, totalPages} = usePlanets();

  if (loading) {
    return (
      <div aria-busy="true" className="p-4 text-sm text-gray-600">Loading planets…</div>
    );
  }

  if (error) {
    return (
      <div role="alert"
           className="p-4 rounded border border-red-200 bg-red-50 text-red-700 flex items-center justify-between gap-4">
        <span>Failed to load planets: {error}</span>
        <Button onClick={refreshPlanets}>Retry</Button>
      </div>
    );
  }

  if (!planets || planets.length === 0) {
    return <div className="p-4 text-sm text-gray-600">No planets found.</div>;
  }

  return (
    <section className="p-4 flex flex-col gap-2">
      <div>
        <h2 className="text-xl font-semibold mb-3">Planets</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {planets.map((planet) => (
            <li key={planet.url} className="p-3 rounded border bg-gray-800 shadow-sm">
              <p className="font-medium">{planet.name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-end gap-1">
        <Button onClick={() => fetchPlanets(currentPage - 1)} disabled={currentPage <= 1}>Previous page</Button>
        <span>Page: {currentPage}</span>
        <Button onClick={() => fetchPlanets(currentPage + 1)} disabled={currentPage >= totalPages}>Next page</Button></div>
    </section>
  );
}

export default PlanetsClient;
