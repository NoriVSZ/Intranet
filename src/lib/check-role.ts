// src/lib/check-role.ts
import type { AstroCookies } from 'astro';
const DIRECTUS_URL = import.meta.env.DIRECTUS_URL || 'http://intranet-directus:8055';

export async function getUserRole(cookies: AstroCookies): Promise<string | null> {
  const session = cookies.get('directus_session_token');
  if (!session?.value) return null;
  
  try {
    const res = await fetch(`${DIRECTUS_URL}/users/me?fields=role.name`, {
      headers: {
        'Cookie': `directus_session_token=${session.value}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (res.ok) {
      const data = await res.json();
      return data.data?.role?.name || null;
    }
  } catch (e) {
    console.error('Error getting user role:', e);
  }
  
  return null;
}

export function hasRole(userRole: string | null, allowed: string[]): boolean {
  return userRole ? allowed.includes(userRole) : false;
}
