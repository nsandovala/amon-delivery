"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleLogin() {
    const role = login(email);

    if (!role) {
      alert("Correo no reconocido. Usa admin, tienda o repartidor.");
      return;
    }

    if (role === "admin") router.push("/dashboard");
    if (role === "tienda") router.push("/tienda");
    if (role === "repartidor") router.push("/repartidor");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 text-white">
      <div className="bg-black/40 p-8 rounded-xl w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Iniciar sesión</h1>

        <input
          className="w-full bg-black/50 border border-white/20 rounded p-2 mb-4"
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-emerald-500 hover:bg-emerald-600 py-2 rounded"
        >
          Continuar
        </button>
      </div>
    </main>
  );
}
