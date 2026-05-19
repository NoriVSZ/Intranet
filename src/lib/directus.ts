import { createDirectus, rest, authentication } from '@directus/sdk';

const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http:localhost:8055';

export const directus = createDirectus(directusUrl).with(rest());

export const createAuthClient = () => {
  return createDirectus(directusUrl)
  .with(authentication())
  .with(rest());
};

// assets (imagenes, archivos)
export const getAssetUrl = (assetId: string) => {
  return `${directusUrl}/assets/${assetId}`;
}

// rutas del panel del admin de Directus
export const getAdminUrl = (path: string) => {
  const cleanPath = path.replace(/^\/+/, '');
  return `${directusUrl}/admin/${cleanPath}`;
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