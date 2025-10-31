"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">

      {/* Tentang Proyek dengan Storytelling */}
      <motion.div
        className="bg-white shadow-md rounded-2xl p-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-green-600 mb-4">Tentang Proyek</h1>
        <p className="text-gray-700 leading-relaxed mb-4">
          Proyek ini lahir dari ketertarikan saya terhadap dunia animasi dan multiverse, khususnya Rick & Morty. Awalnya, saya ingin membuat aplikasi sederhana untuk menampilkan daftar karakter, tapi perlahan berkembang menjadi aplikasi dengan detail lengkap, animasi, dan interaktivitas.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Selama proses pembuatan, saya menghadapi beberapa kendala, seperti penanganan search yang harus otomatis kembali ke default ketika kosong, serta memastikan UI tetap clean, modern, dan responsif di semua perangkat. Motion dan animasi saya tambahkan agar pengalaman pengguna lebih menyenangkan dan transisi antar halaman terasa halus.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Proyek ini juga menjadi latihan untuk menguasai struktur komponen di Next.js, implementasi TypeScript, Tailwind CSS, serta pengelolaan state dan efek samping dengan React hooks.
        </p>
      </motion.div>

      {/* Fitur */}
      <motion.div
        className="bg-white shadow-md rounded-2xl p-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-green-600 mb-4">Fitur</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Daftar karakter dengan pagination dan search filter otomatis.</li>
          <li>Detail karakter lengkap dengan informasi, gambar, dan status interaktif.</li>
          <li>UI modern, responsive, clean, minimalis ala travel portal website.</li>
          <li>Loading state, error handling, UX smooth, dan transisi halaman halus.</li>
          <li>Motion & animasi diterapkan untuk interaksi, hover, dan navigasi halaman.</li>
        </ul>
      </motion.div>

      {/* Pembuat */}
      <motion.div
        className="bg-white shadow-md rounded-2xl p-8 text-gray-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-green-600 mb-4">Pembuat</h2>
        <p>
          Dibuat oleh <strong>Risky Adit Pratama</strong>. Proyek ini menunjukkan kemampuan struktur komponen, clean code, responsive design, dan penggunaan Next.js modern dengan animasi dan motion yang halus. 
          Selain itu, juga menjadi catatan pengalaman dalam membangun proyek fullstack yang interaktif dan menarik.
        </p>
      </motion.div>

      {/* Tombol Kembali */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-transform transform hover:scale-105"
        >
          ← Kembali ke Home
        </Link>
      </motion.div>
    </main>
  );
}