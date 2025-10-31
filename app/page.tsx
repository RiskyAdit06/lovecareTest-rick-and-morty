"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CharacterCard from "./components/CharacterCard";
import Pagination from "./components/Pagination";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  const [characters, setCharacters] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  // Fetch data whenever page or query changes
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        let url = `https://rickandmortyapi.com/api/character?page=${page}`;
        if (query) url += `&name=${query}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.error) {
          if (query) {
            // Jika query tidak ditemukan, reset ke default
            setQuery("");
            setPage(1);
          } else {
            setCharacters([]);
            setTotalPages(1);
          }
        } else {
          setCharacters(data.results || []);
          setTotalPages(data.info.pages);
        }
      } catch {
        setCharacters([]);
        setTotalPages(1);
      }
      setLoading(false);
    }

    fetchData();
  }, [page, query]);

  // Auto reset ketika search dikosongkan
  useEffect(() => {
    if (search === "" && query !== "") {
      setPage(1);
      setQuery(""); // otomatis reload ke default
    }
  }, [search, query]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    setQuery(search);
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center bg-[url('https://wallpapers.com/images/hd/rick-and-morty-portal-oav9z6t1s4w0w1ff.jpg')] bg-cover bg-center rounded-b-3xl shadow-lg mb-12">
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          className="relative text-center z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Rick and Morty Explorer</h1>
          <p className="text-white/80 text-lg sm:text-xl">Jelajahi karakter-karakter dari multiverse Rick & Morty</p>
        </motion.div>
      </section>

      <main className="max-w-7xl mx-auto px-6 pb-12">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex justify-center mb-10 gap-3">
          <input
            type="text"
            placeholder="Cari karakter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-96 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
          >
            Search
          </button>
        </form>

        {/* Characters Grid */}
        {loading ? (
          <div className="text-center text-gray-500 text-xl font-medium">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ repeat: Infinity, duration: 1, yoyo: true }}
            >
              Loading characters...
            </motion.p>
          </div>
        ) : characters.length === 0 ? (
          <div className="text-center text-gray-500 text-lg font-medium">
            Karakter "{query}" tidak ditemukan.
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {characters.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </main>
    </>
  );
}