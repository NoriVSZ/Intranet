/// <reference types="astro/client" />

interface User {
  id: string;
  email: string;
  role?: {
    name: string;
  };
}

declare namespace App {
  interface Locals {
    user: User | null;
    userRole: string | null;
    isAuthenticated: boolean;
  }
}