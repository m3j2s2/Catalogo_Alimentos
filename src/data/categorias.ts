type Categoria = {
  id: string;
  nombre: string;
  color: string;
};

export const categorias: Categoria[] = [
  { id: 'beverages',     nombre: 'Bebidas',     color: '#C8602A' },
  { id: 'dairies',       nombre: 'Lácteos',     color: '#7B5EA7' },
  { id: 'chocolates',    nombre: 'Chocolates',  color: '#3D2B1F' },
  { id: 'snacks',        nombre: 'Snacks',      color: '#C8960A' },
  { id: 'organic',       nombre: 'Orgánico',    color: '#2D5016' },
  { id: 'vegan',         nombre: 'Vegano',      color: '#4A7C59' },
  { id: 'cereals',       nombre: 'Cereales',    color: '#8B1A1A' },
  { id: 'sauces',        nombre: 'Salsas',      color: '#3B5323' },
  { id: 'oils-and-fats', nombre: 'Aceites',     color: '#7A6040' },
  { id: 'frozen-foods',  nombre: 'Congelados',  color: '#2F4F6F' },
];
