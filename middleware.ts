import { defineMiddleware } from 'astro:middleware';
import { directus } from './src/lib/directus';
import { readMe } from '@directus/sdk';

export const onRequest = defineMiddleware(async (context, next) => {
  // Obtener token de cookie
  const token = context.cookies.get('directus_token');
  
  let user: any = null;
  let userRole: string | null = null;
  
  if (token) {
    try {
      // Validar token y obtener usuario
      const response: any = await directus.request(readMe({
        fields: ['id', 'email', 'role']
      }));
      
      user = response;
      userRole = response.role?.name || null;
    } catch (error) {
      // Token inválido, limpiar cookie
      context.cookies.delete('directus_token');
    }
  }
  
  // Pasar usuario y rol a todas las páginas
  context.locals.user = user;
  context.locals.userRole = userRole;
  context.locals.isAuthenticated = !!user;
  
  return next();
});