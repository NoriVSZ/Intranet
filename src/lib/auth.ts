import type { AstroCookies } from 'astro';
import type { DirectusUser } from './directus';
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';
const SESSION_DURATION = 7 * 60 * 60 * 1000; // 7 horas en milisegundos


//  Iniciar sesión con Directus usando modo sesión (cookie)

export async function login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        mode: 'session', // session x cookies
      }),
      credentials: 'include',
    });

    if (!response.ok) {
      return {
        success: false,
        error: 'Credenciales invalidas, comunicarse con cti',
      };
    }

    // Obtener la cookie de sesión de Directus
    const setCookieHeader = response.headers.get('set-cookie');
    
    if (!setCookieHeader) {
      return {
        success: false,
        error: 'Error al obtener sesión',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: 'Error de conexión con el servidor',
    };
  }
}


//  Cerrar sesión en Directus

export async function logout(refreshToken?: string): Promise<boolean> {
  try {
    const body = refreshToken 
      ? { refresh_token: refreshToken, mode: 'session' }
      : { mode: 'session' };

    const response = await fetch(`${DIRECTUS_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      credentials: 'include',
    });

    return response.ok;
  } catch (error) {
    console.error('Logout error:', error);
    return false;
  }
}

// Obtener user desde directus
export async function getCurrentUser(cookies: AstroCookies): Promise<DirectusUser | null> {
  const sessionCookie = cookies.get('directus_session_token');
  
  if (!sessionCookie?.value) {
    return null;
  }

  try {
    const response = await fetch(`${DIRECTUS_URL}/users/me?fields=*.*,role.id,role.name`, {
      headers: {
        'Cookie': `directus_session_token=${sessionCookie.value}`,
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.data as DirectusUser;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
}

// refresh del token de sesion
export async function refreshSession(): Promise<boolean> {
  try {
    const response = await fetch(`${DIRECTUS_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mode: 'session' }),
      credentials: 'include',
    });

    return response.ok;
  } catch (error) {
    console.error('Refresh error:', error);
    return false;
  }
}

// Verificar roles permitidos
export function hasRole(user: DirectusUser | null, allowedRoles: string[]): boolean {
  if (!user?.role?.name) return false;
  return allowedRoles.includes(user.role.name);
}

// Verificar autenticacion
export function isAuthenticated(user: DirectusUser | null): boolean {
  return user !== null && user.id !== undefined;
}
