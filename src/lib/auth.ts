import type { AstroCookies } from 'astro';
import type { DirectusUser } from './directus';

const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';
const SESSION_DURATION = 7 * 60 * 60; // 7 horas en SEGUNDOS

// 🔴 CAMBIO: Ahora recibe 'cookies' como parámetro
export async function login(
  email: string, 
  password: string, 
  cookies: AstroCookies
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        mode: 'session',
      }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: 'Credenciales invalidas, comunicarse con cti',
      };
    }

    const data = await response.json();
    const refreshToken = data.data?.refresh_token;

    if (!refreshToken) {
      return {
        success: false,
        error: 'Error al obtener sesión',
      };
    }

    // Setear la cookie manualmente desde Astro
    // Usamos 'directus_session_token' para que coincida con tu código
    cookies.set('directus_session_token', refreshToken, {
      httpOnly: true,
      secure: false, // false porque usas HTTP (cambia a true cuando uses HTTPS)
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_DURATION,
    });

    return { success: true };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: 'Error de conexión con el servidor',
    };
  }
}

// CAMBIO: Ahora recibe 'cookies' para eliminarla
export async function logout(cookies: AstroCookies): Promise<boolean> {
  const sessionCookie = cookies.get('directus_session_token');
  
  if (sessionCookie?.value) {
    try {
      await fetch(`${DIRECTUS_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': `directus_session_token=${sessionCookie.value}`,
        },
        body: JSON.stringify({ mode: 'session' }),
      });
    } catch (error) {
      console.error('Logout fetch error:', error);
    }
  }

  // Eliminar la cookie del navegador
  cookies.delete('directus_session_token', { path: '/' });
  return true;
}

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

// CAMBIO: Ahora recibe 'cookies' para actualizarla
export async function refreshSession(cookies: AstroCookies): Promise<boolean> {
  const sessionCookie = cookies.get('directus_session_token');
  
  if (!sessionCookie?.value) {
    return false;
  }

  try {
    const response = await fetch(`${DIRECTUS_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `directus_session_token=${sessionCookie.value}`,
      },
      body: JSON.stringify({ mode: 'session' }),
    });

    if (response.ok) {
      const data = await response.json();
      // Actualizar la cookie con el nuevo refresh token
      cookies.set('directus_session_token', data.data.refresh_token, {
        httpOnly: true,
        secure: false, // false para HTTP, true para HTTPS
        sameSite: 'lax',
        path: '/',
        maxAge: SESSION_DURATION,
      });
      return true;
    }
    return false;
  } catch (error) {
    console.error('Refresh error:', error);
    return false;
  }
}

export function hasRole(user: DirectusUser | null, allowedRoles: string[]): boolean {
  if (!user?.role?.name) return false;
  return allowedRoles.includes(user.role.name);
}

export function isAuthenticated(user: DirectusUser | null): boolean {
  return user !== null && user.id !== undefined;
}