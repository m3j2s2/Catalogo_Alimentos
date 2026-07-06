import { useInfiniteQuery } from '@tanstack/react-query';

import { buscarProductos } from '@/src/services/productos.service';
import type { OpcionesProducto } from '@/src/services/productos.service';

export function useProductos(opciones: Omit<OpcionesProducto, 'page'>) {
  return useInfiniteQuery({
    queryKey: ['productos', opciones],
    queryFn: ({ pageParam }) => buscarProductos({ ...opciones, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (ultimaPagina, todasPaginas, ultimoParam) => {
      const cargados = todasPaginas.flatMap(p => p.productos).length;
      return cargados < ultimaPagina.total ? ultimoParam + 1 : undefined;
    },
    staleTime: 2_000,
  });
}
