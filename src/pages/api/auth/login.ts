import type { APIRoute } from 'astro';

// Usar DIRECTUS_URL para llamadas del servidor (dentro de Docker)
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { email, password } = await request.json();

    // Validar campos
    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'Email y contraseña son requeridos' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Login en Directus (llamada del servidor)
    const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email, 
        password, 
        mode: 'json' // Cambiado de 'session' a 'json' para mejor manejo
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Directus login error:', errorData);
      return new Response(
        JSON.stringify({ error: 'Credenciales invalidas, comunicarse con cti' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const data = await response.json();
    
    // Guardar el token en cookies
    if (data.data?.access_token) {
      cookies.set('directus_session_token', data.data.access_token, {
        httpOnly: true,
        secure: false, // Cambia a true al usar HTTPS
        sameSite: 'lax',
        path: '/',
        maxAge: 7 * 60 * 60, // 7 horas
      });
    }

    // Obtener información del usuario usando el token
    const userResponse = await fetch(`${DIRECTUS_URL}/users/me?fields=id,email,first_name,last_name,role.name`, {
      headers: {
        'Authorization': `Bearer ${data.data.access_token}`,
      }
    });

    let userData = null;
    if (userResponse.ok) {
      const userDataJson = await userResponse.json();
      userData = userDataJson.data;
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        user: userData
      }),
      { 
        headers: { 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('API Login error:', error);
    return new Response(
      JSON.stringify({ error: 'Error interno del servidor' }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};