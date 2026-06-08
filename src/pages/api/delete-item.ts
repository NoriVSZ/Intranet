import type { APIRoute } from 'astro';

const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const { collection, id } = body;
    
    if (!collection || !id) {
      return new Response(
        JSON.stringify({ error: 'Collection e ID son requeridos' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Verificar sesión
    const session = cookies.get('directus_session_token');
    if (!session?.value) {
      return new Response(
        JSON.stringify({ error: 'No autorizado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Verificar rol del usuario
    const userRes = await fetch(`${DIRECTUS_URL}/users/me?fields=role.name`, {
      headers: {
        'Cookie': `directus_session_token=${session.value}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!userRes.ok) {
      return new Response(
        JSON.stringify({ error: 'Error al verificar permisos' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    const userData = await userRes.json();
    const userRole = userData.data?.role?.name;
    const allowedRoles = ['CTI admin', 'editor'];
    
    if (!allowedRoles.includes(userRole)) {
      return new Response(
        JSON.stringify({ error: 'No tienes permisos para eliminar' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Eliminar item de Directus
    const deleteResponse = await fetch(`${DIRECTUS_URL}/items/${collection}/${id}`, {
      method: 'DELETE',
      headers: {
        'Cookie': `directus_session_token=${session.value}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!deleteResponse.ok) {
      const errorData = await deleteResponse.json().catch(() => ({}));
      console.error('Error al eliminar de Directus:', errorData);
      return new Response(
        JSON.stringify({ error: 'Error al eliminar el documento' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
    
  } catch (error) {
    console.error('API DELETE error:', error);
    return new Response(
      JSON.stringify({ error: 'Error interno del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};