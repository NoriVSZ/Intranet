import type { APIRoute } from 'astro';
const DIRECTUS_URL = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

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

    // Login en Directus
    const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email, 
        password, 
        mode: 'session' 
      }),
      credentials: 'include'
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: 'Credenciales invalidas, comunicarse con cti' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Obtener cookies de respuesta de Directus
    const setCookieHeader = response.headers.get('set-cookie');
    
    if (setCookieHeader) {
      // establecer cookies en Astro
      const cookies_to_set = setCookieHeader.split(',');
      
      for (const cookie of cookies_to_set) {
        const [cookiePart] = cookie.trim().split(';');
        const [name, value] = cookiePart.split('=');
        
        if (name && value) {
          cookies.set(name.trim(), value.trim(), {
            httpOnly: true,
            secure: import.meta.env.PROD, // Solo HTTPS en producción
            sameSite: 'lax',
            path: '/',
            maxAge: 7 * 60 * 60, // 7 horas
          });
        }
      }
    }

    // Obtener información del usuario
    const userResponse = await fetch(`${DIRECTUS_URL}/users/me?fields=id,email,first_name,last_name,role.name`, {
      headers: {
        'Cookie': setCookieHeader || '',
      },
      credentials: 'include'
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