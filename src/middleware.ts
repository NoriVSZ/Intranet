import { defineMiddleware } from 'astro:middleware';
import { getCurrentUser } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
  // Obtener usuario actual
  const user = await getCurrentUser(context.cookies);
  
  // Agregar usuario al contexto para usar en páginas
  context.locals.user = user;
  context.locals.isAuthenticated = !!user;
  context.locals.userRole = user?.role?.name || null;

  // Ejemplos de protección de rutas (descomentar si es necesario):
  
  // Proteger rutas de admin
  // if (context.url.pathname.startsWith('/admin') && !user) {
  //   return context.redirect('/');
  // }
  
  // Proteger rutas solo para editores
  // if (context.url.pathname.startsWith('/editar') && user?.role?.name !== 'editor') {
  //   return new Response('Acceso denegado', { status: 403 });
  // }

  return next();
});

// Extender tipos de Astro.locals
declare global {
  namespace App {
    interface Locals {
      user: any;
      isAuthenticated: boolean;
      userRole: string | null;
    }
  }
}