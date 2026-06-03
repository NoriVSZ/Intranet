import type { APIRoute } from 'astro';
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export const POST: APIRoute = async ({ cookies }) => {
  try {
    const sessionCookie = cookies.get('directus_session_token');
    
    if (!sessionCookie?.value) {
      return new Response(
        JSON.stringify({ error: 'No hay sesión activa' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const response = await fetch(`${DIRECTUS_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `directus_session_token=${sessionCookie.value}`
      },
      body: JSON.stringify({ mode: 'session' }),
      credentials: 'include'
    });

    if (!response.ok) {
      cookies.delete('directus_session_token', { path: '/' });
      return new Response(
        JSON.stringify({ error: 'Sesión expirada' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Actualiza cookies si Directus devuelve nuevas
    const setCookieHeader = response.headers.get('set-cookie');
    if (setCookieHeader) {
      const cookies_to_set = setCookieHeader.split(',');
      
      for (const cookie of cookies_to_set) {
        const [cookiePart] = cookie.trim().split(';');
        const [name, value] = cookiePart.split('=');
        
        if (name && value) {
          cookies.set(name.trim(), value.trim(), {
            httpOnly: true,
            secure: import.meta.env.PROD,
            sameSite: 'lax',
            path: '/',
            maxAge: 7 * 60 * 60, // 7 horas
          });
        }
      }
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('API Refresh error:', error);
    return new Response(
      JSON.stringify({ error: 'Error al refrescar sesión' }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
