export type AppRoute =
  | '/(tabs)'
  | '/(tabs)/search'
  | '/(tabs)/favorites'
  | '/product/[id]';

export const ROUTES = {
  inicio:    '/(tabs)'           as AppRoute,
  buscar:    '/(tabs)/search'    as AppRoute,
  favoritos: '/(tabs)/favorites' as AppRoute,
  ficha:     '/product/[id]'     as AppRoute,
} as const;

export function buildRoute(ruta: '/product/[id]', params: { id: string }): string;
export function buildRoute(ruta: Exclude<AppRoute, '/product/[id]'>): AppRoute;
export function buildRoute(ruta: AppRoute, params?: Record<string, string>): string {
  if (!params) return ruta;
  return Object.entries(params).reduce(
    (r, [k, v]) => r.replace(`[${k}]`, v),
    ruta as string,
  );
}
