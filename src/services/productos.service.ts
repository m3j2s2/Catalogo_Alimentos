const BASE_URL = 'https://world.openfoodfacts.org';

const HEADERS = {
  'User-Agent': 'UNTDF TNT 2026',
};

export type Calificacion = 'a' | 'b' | 'c' | 'd' | 'e';

export type Nutrientes = {
  'energy-kcal_100g'?: number;
  energy_100g?: number;
  proteins_100g?: number;
  fat_100g?: number;
  'saturated-fat_100g'?: number;
  carbohydrates_100g?: number;
  sugars_100g?: number;
  fiber_100g?: number;
  salt_100g?: number;
};

export type Producto = {
  code: string;
  product_name: string;
  brands?: string;
  image_url?: string;
  image_front_url?: string;
  nutriscore_grade?: Calificacion;
  ecoscore_grade?: Calificacion;
  nova_group?: number;
  ingredients_text?: string;
  allergens?: string;
  labels?: string;
  categories?: string;
  nutriments?: Nutrientes;
};

export type RespuestaBusqueda = {
  productos: Producto[];
  total: number;
  pagina: number;
  tamanioPagina: number;
};

export type OpcionesProducto = {
  query?: string;
  category?: string;
  brand?: string;
  label?: string;
  page?: number;
};

const VACIO: RespuestaBusqueda = { productos: [], total: 0, pagina: 1, tamanioPagina: 20 };

const CAMPOS_LISTA = [
  'code', 'product_name', 'brands',
  'image_front_url', 'image_url',
  'nutriscore_grade', 'ecoscore_grade',
  'labels', 'categories',
].join(',');

const CAMPOS_DETALLE = [
  ...CAMPOS_LISTA.split(','),
  'nova_group', 'ingredients_text', 'allergens', 'nutriments',
].join(',');

async function apiFetch(url: string): Promise<Response> {
  return fetch(url, { headers: HEADERS });
}

export async function buscarProductos(opciones: OpcionesProducto): Promise<RespuestaBusqueda> {
  const pagina = opciones.page ?? 1;

  // Construimos la URL manualmente para evitar que URLSearchParams
  // codifique el ":" de "en:cereals" como "en%3Acereals",
  // lo que rompe el filtrado en el servidor CGI de Open Food Facts.
  const partes: string[] = [
      `${BASE_URL}/cgi/search.pl`,
      `?action=process`,
      `&json=1`,
      `&page_size=20`,
      `&page=${pagina}`,
      `&fields=${CAMPOS_LISTA}`,
    ];

  if (opciones.query) partes.push(`&search_terms=${encodeURIComponent(opciones.query)}`);
  // Para marcas usamos search_terms ya que los productos suelen estar
  // etiquetados con la sub-marca y no la holding (PepsiCo → Pepsi, Lay's).
  if (opciones.brand && !opciones.query) partes.push(`&search_terms=${encodeURIComponent(opciones.brand)}`);

  let i = 0;
  if (opciones.category) {
    partes.push(`&tagtype_${i}=categories`);
    partes.push(`&tag_contains_${i}=contains`);
    partes.push(`&tag_${i}=en:${opciones.category}`);
    i++;
  }
  if (opciones.label) {
    partes.push(`&tagtype_${i}=labels`);
    partes.push(`&tag_contains_${i}=contains`);
    partes.push(`&tag_${i}=en:${opciones.label}`);
  }

  const url = partes.join('');
  const res = await apiFetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();

  const productos: Producto[] = data.products ?? [];
  const total: number = data.count ?? 0;

  // Open Food Facts a veces responde 200 con products:[] pero count>0 (glitch de servidor).
  // Lanzar error permite que TanStack Query reintente automáticamente.
  if (productos.length === 0 && total > 0) {
    throw new Error(`Respuesta vacía: count=${total} pero products=[]`);
  }

  return {
    productos,
    total,
    pagina:         data.page ?? pagina,
    tamanioPagina:  data.page_size ?? 20,
  };
}

export async function obtenerProducto(codigo: string): Promise<Producto | null> {
  try {
    const res = await apiFetch(
      `${BASE_URL}/api/v2/product/${codigo}.json?fields=${CAMPOS_DETALLE}`,
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (data.status !== 1) return null;
    return data.product;
  } catch {
    return null;
  }
}
