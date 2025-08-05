import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const fetchItems = useCallback(async () => {
    const abortController = new AbortController();
    const url = new URL(`http://${window.location.hostname}:3001/api/items`);
    url.search = new URLSearchParams({
        limit: 500,
    }).toString();

    const res = await fetch(url, {
        signal: abortController.signal,
    });
    const json = await res.json();
    setItems(json);
    return () => abortController.abort();
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);