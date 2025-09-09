
import './App.css';
import React, { useEffect, useState } from 'react';
import DogBreeds from './data/api';

import BreedList from './components/BreedList';
import SearchBar from './components/SearchBar';

function App() {

  const [breeds, setBreeds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBreeds = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await DogBreeds();
        setBreeds(data.data || []);
      } catch (err) {
        setError('Failed to fetch dog breeds.');
      } finally {
        setLoading(false);
      }
    };
    fetchBreeds();
  }, []);

  // Filter breeds by search
  const filteredBreeds = breeds.filter(breed => {
    const name = breed.attributes?.name?.toLowerCase() || "";
    return name.includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 p-4">
      <h1 className="text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg">Dog Breeds</h1>
      <SearchBar value={search} onChange={setSearch} />
      {loading && <div className="text-center text-lg text-gray-300">Loading...</div>}
      {error && <div className="text-center text-red-400">{error}</div>}
      {!loading && !error && <BreedList breeds={filteredBreeds} />}
    </div>
  );
}

export default App;
