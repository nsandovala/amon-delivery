"use client";

export type UserRole = "admin" | "tienda" | "repartidor" | null;

export function login(email: string): UserRole {
  const e = email.toLowerCase();

  if (e.includes("admin")) {
    localStorage.setItem("role", "admin");
    return "admin";
  }

  if (e.includes("store") || e.includes("tienda")) {
    localStorage.setItem("role", "tienda");
    return "tienda";
  }

  if (e.includes("rider") || e.includes("repartidor")) {
    localStorage.setItem("role", "repartidor");
    return "repartidor";
  }

  return null;
}

export function getRole(): UserRole {
  return (localStorage.getItem("role") as UserRole) || null;
}

export function logout() {
  localStorage.removeItem("role");
}
