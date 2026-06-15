import { createDirectus, rest, authentication } from '@directus/sdk';

// URL para llamadas DESDE EL SERVIDOR (SSR) → Directus
// En Docker: 'http://directus:8055' (red interna)
// En desarrollo local: fallback a localhost
const DIRECTUS_INTERNAL_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

// URL para llamadas DESDE EL NAVEGADOR (cliente) → Directus
// Siempre apunta a donde el navegador puede alcanzar la API
const DIRECTUS_PUBLIC_URL = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://intranet2.hospital.fach.cl:8055';

// Cliente para uso en servidor (SSR, API routes, load functions)
export const directus = createDirectus(DIRECTUS_INTERNAL_URL).with(rest());

// Cliente para uso en cliente (componentes interactivos, si lo necesitas)
export const directusClient = createDirectus(DIRECTUS_PUBLIC_URL).with(rest());

// assets (imagenes, archivos) - usa la URL pública para que el navegador las cargue
export const getAssetUrl = (assetId: string) => {
  return `${DIRECTUS_PUBLIC_URL}/assets/${assetId}`;
}

// rutas del panel del admin de Directus - también URL pública
export const getAdminUrl = (path: string) => {
  const cleanPath = path.replace(/^\/+/, '');
  return `${DIRECTUS_PUBLIC_URL}/admin/${cleanPath}`;
}

// ... el resto de tus interfaces (DirectusUser, LoginCredentials, etc.) se mantienen igual
export interface DirectusUser {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role?: {
    id: string;
    name: string;
  };
  status?: string;
  [key: string]: any;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  expires: number;
  refresh_token: string;
}