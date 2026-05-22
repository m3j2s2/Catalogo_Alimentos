import { createContext, useContext, useState } from 'react';
import type { FC, ReactNode } from 'react';

import type { Producto } from '@/src/services/productos.service';

type FavoritosContextType = {
  favoritos: Producto[];
  agregarFavorito: (producto: Producto) => void;
  quitarFavorito: (codigo: string) => void;
  esFavorito: (codigo: string) => boolean;
};

const FavoritosContext = createContext<FavoritosContextType>({
  favoritos: [],
  agregarFavorito: () => {},
  quitarFavorito: () => {},
  esFavorito: () => false,
});

export const FavoritosProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [favoritos, setFavoritos] = useState<Producto[]>([]);

  const agregarFavorito = (producto: Producto) =>
    setFavoritos(prev => [...prev, producto]);

  const quitarFavorito = (codigo: string) =>
    setFavoritos(prev => prev.filter(p => p.code !== codigo));

  const esFavorito = (codigo: string) =>
    favoritos.some(p => p.code === codigo);

  return (
    <FavoritosContext.Provider value={{ favoritos, agregarFavorito, quitarFavorito, esFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};

export const useFavoritos = () => useContext(FavoritosContext);
