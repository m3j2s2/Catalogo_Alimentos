export type Marca = {
  id: string;
  nombre: string;
  color: string;
};

export const marcas: Marca[] = [
  { id: 'nestle',    nombre: 'nestle',    color: '#888888' },
  { id: 'coca-cola', nombre: 'coca-cola', color: '#CC0000' },
  { id: 'pepsi',     nombre: 'pepsi',     color: '#004B93' },
  { id: 'danone',    nombre: 'danone',    color: '#003087' },
  { id: 'kelloggs',  nombre: 'kelloggs',  color: '#CC0000' },
  { id: 'unilever',  nombre: 'unilever',  color: '#1F36C7' },
  { id: 'mondelez',  nombre: 'mondelez',  color: '#7B3F7C' },
  { id: 'mars',      nombre: 'mars',      color: '#C0392B' },
  { id: 'ferrero',   nombre: 'ferrero',   color: '#8B4513' },
  { id: 'lactalis',  nombre: 'lactalis',  color: '#E84B68' },
];
