import type { APIRoute } from 'astro';
import logo from '../assets/logo-fisica.png?inline';

export const GET: APIRoute = () => {
  // The tab reserves a square slot. Center the original 519 × 716 artwork in it.
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 716 716">
  <image href="${logo}" x="98.5" y="0" width="519" height="716" preserveAspectRatio="xMidYMid meet"/>
</svg>`;

  return new Response(icon, { headers: { 'Content-Type': 'image/svg+xml' } });
};
