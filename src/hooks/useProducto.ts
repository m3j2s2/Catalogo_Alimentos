import { useQuery } from '@tanstack/react-query';

import { obtenerProducto } from '@/src/services/productos.service';

export function useProducto(codigo: string) {
  return useQuery({
    queryKey: ['producto', codigo],
    queryFn: () => obtenerProducto(codigo),
    staleTime: 5 * 60 * 1000,
    enabled: !!codigo,
  });
}
