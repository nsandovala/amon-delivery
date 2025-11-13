"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center text-white px-4">
      <h1 className="text-4xl font-bold mb-4">AMON Delivery</h1>
      <p className="text-lg mb-8 text-gray-300 max-w-xl text-center">
        Un portal simple que conecta emprendedores reales con los barrios.
      </p>

      <div className="flex gap-4">
        {/* Botón REAL de login */}
        <Link
          href="/login"
          className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded text-white font-semibold"
        >
          Iniciar sesión
        </Link>

        {/* Botón DEMO (va directo al panel sin login) */}
        <Link
          href="/dashboard"
          className="border border-gray-400 hover:bg-white/10 px-6 py-3 rounded font-semibold"
        >
          Ver demo del panel
        </Link>
      </div>
    </main>
  );
}
