import type { APIRoute } from 'astro';
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export const POST: APIRoute = async ({ cookies }) => {
  try {
    const sessionCookie = cookies.get('directus_session_token');
    
    // Logout en Directus
    if (sessionCookie) {
      await fetch(`${DIRECTUS_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': `directus_session_token=${sessionCookie.value}`
        },
        body: JSON.stringify({ mode: 'session' }),
        credentials: 'include'
      });
    }

    // Eliminar cookie local
    cookies.delete('directus_session_token', { path: '/' });

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('API Logout error:', error);
    return new Response(
      JSON.stringify({ error: 'Error al cerrar sesión' }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
