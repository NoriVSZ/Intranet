import type { APIRoute } from 'astro';
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export const GET: APIRoute = async ({ cookies }) => {
  try {
    const sessionCookie = cookies.get('directus_session_token');
    
    if (!sessionCookie?.value) {
      return new Response(
        JSON.stringify({ authenticated: false }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    const response = await fetch(`${DIRECTUS_URL}/users/me?fields=id,email,first_name,last_name,role.id,role.name,status`, {
      headers: {
        'Cookie': `directus_session_token=${sessionCookie.value}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });

    if (!response.ok) {
      cookies.delete('directus_session_token', { path: '/' });
      return new Response(
        JSON.stringify({ authenticated: false }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    
    return new Response(
      JSON.stringify({ 
        authenticated: true,
        user: data.data
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('API Me error:', error);
    return new Response(
      JSON.stringify({ error: 'Error al obtener usuario' }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
