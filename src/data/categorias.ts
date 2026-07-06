export type Categoria = {
  id: string;
  nombre: string;
  color: string;
  icono: string;
};

export const categorias: Categoria[] = [
  { id: 'beverages',            nombre: 'beverages',            color: '#4472CA', icono: '🍸' },
  { id: 'dairies',              nombre: 'dairies',              color: '#E9C43E', icono: '🥛' },
  { id: 'snacks',               nombre: 'snacks',               color: '#E84B68', icono: '🍟' },
  { id: 'breakfasts',           nombre: 'breakfasts',           color: '#EE7E30', icono: '☕' },
  { id: 'desserts',             nombre: 'desserts',             color: '#9B66CC', icono: '🍰' },
  { id: 'chocolates',           nombre: 'chocolates',           color: '#2E2E2E', icono: '🍫' },
  { id: 'biscuits-and-cakes',   nombre: 'biscuits-and-cakes',   color: '#B88A1A', icono: '🥐' },
  { id: 'cereals-and-potatoes', nombre: 'cereals-and-potatoes', color: '#2BAD8E', icono: '🥣' },
  { id: 'meals',                nombre: 'meals',                color: '#CC3333', icono: '🍽️' },
  { id: 'plant-based-foods',    nombre: 'plant-based-foods',    color: '#3D8A5C', icono: '🌱' },
];
