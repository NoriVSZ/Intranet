import { createDirectus, rest, authentication } from '@directus/sdk';

const DIRECTUS_URL = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

export const directus = createDirectus(DIRECTUS_URL).with(rest());

// assets (imagenes, archivos)
export const getAssetUrl = (assetId: string) => {
  return `${DIRECTUS_URL}/assets/${assetId}`;
}

// rutas del panel del admin de Directus
export const getAdminUrl = (path: string) => {
  const cleanPath = path.replace(/^\/+/, '');
  return `${DIRECTUS_URL}/admin/${cleanPath}`;
}

// tipos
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