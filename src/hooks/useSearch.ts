import { useState, useCallback } from 'react';
import { SearchCriteria, SearchState } from '../types';

const STORAGE_KEY = 'pj_travel_search';

export function useSearch() {
  const [searchState, setSearchState] = useState<SearchState>({
    isLoading: false,
    hasResults: false,
    criteria: null,
    resultCount: 0,
  });

  const saveToStorage = useCallback((criteria: SearchCriteria) => {
    const entry = {
      ...criteria,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
  }, []);

  const getFromStorage = useCallback((): SearchCriteria | null => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as SearchCriteria;
    } catch {
      return null;
    }
  }, []);

  const performSearch = useCallback(async (criteria: SearchCriteria) => {
    setSearchState(prev => ({ ...prev, isLoading: true, hasResults: false }));
    saveToStorage(criteria);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate result count based on destination length as a deterministic mock
    const seed = criteria.destination.length + criteria.guests;
    const resultCount = Math.max(4, (seed % 12) + 4);

    setSearchState({
      isLoading: false,
      hasResults: true,
      criteria,
      resultCount,
    });
  }, [saveToStorage]);

  const resetSearch = useCallback(() => {
    setSearchState({
      isLoading: false,
      hasResults: false,
      criteria: null,
      resultCount: 0,
    });
  }, []);

  return { searchState, performSearch, resetSearch, getFromStorage };
}
