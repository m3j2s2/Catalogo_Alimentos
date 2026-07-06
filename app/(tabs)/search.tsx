import { useState } from 'react';
import {
  View, Text, TextInput, FlatList, Pressable,
  StyleSheet, ActivityIndicator, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/Colors';
import { ProductCard } from '@/src/components/ProductCard';
import { useProductos } from '@/src/hooks/useProductos';
import { buildRoute, ROUTES } from '@/src/navigation';

const ETIQUETAS_FILTRO: Record<string, string> = {
  'organic':        'organic',
  'vegan':          'vegan',
  'vegetarian':     'vegetarian',
  'gluten-free':    'gluten-free',
  'no-added-sugar': 'no-added-sugar',
  'fair-trade':     'fair-trade',
  'lactose-free':   'lactose-free',
  'palm-oil-free':  'palm-oil-free',
  'high-fiber':     'high-fiber',
  'low-fat':        'low-fat',
};

const FILTROS = ['all', ...Object.keys(ETIQUETAS_FILTRO)];

function esCodigoBarras(texto: string): boolean {
  return /^\d{8,14}$/.test(texto.trim());
}

export default function PantallaBuscar() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    query?: string;
    category?: string;
    brand?: string;
    label?: string;
  }>();

  const filtroInicial = params.label && ETIQUETAS_FILTRO[params.label] ? params.label : 'all';

  const [texto, setTexto] = useState(params.query ?? '');
  const [filtroActivo, setFiltroActivo] = useState(filtroInicial);
  const [queryActual, setQueryActual] = useState(params.query ?? '');

  const etiquetaTag = filtroActivo === 'all' ? undefined : ETIQUETAS_FILTRO[filtroActivo];

  const { data, isFetching, isError, isFetchingNextPage, fetchNextPage, hasNextPage } = useProductos({
    query: queryActual || undefined,
    category: params.category,
    brand: params.brand,
    label: etiquetaTag,
  });

  const productos = data?.pages.flatMap(p => p.productos) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  const tituloPantalla = params.brand
    ? params.brand
    : params.category
      ? params.category.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      : queryActual || 'All Foods';

  function handleSubmit() {
    const trimmed = texto.trim();
    if (esCodigoBarras(trimmed)) {
      router.push(buildRoute(ROUTES.ficha, { id: trimmed }));
      return;
    }
    setFiltroActivo('all');
    setQueryActual(trimmed);
  }

  function handleCargarMas() {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>

      {/* Barra superior */}
      <View style={styles.barraTop}>
        <Text style={styles.marcaApp}>Digital Epicurean</Text>
      </View>

      {/* Encabezado con título y contador */}
      <View style={styles.encabezado}>
        <Text style={styles.titulo} numberOfLines={1}>{tituloPantalla}</Text>
        <Text style={styles.contador}>{total.toLocaleString()} ITEMS FOUND</Text>
      </View>

      {/* Barra de búsqueda */}
      <View style={styles.filaBusqueda}>
        <Ionicons name="search" size={16} color="#AAAAAA" />
        <TextInput
          style={styles.inputBusqueda}
          placeholder="Search by name, brand, code..."
          placeholderTextColor="#AAAAAA"
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
          keyboardType="default"
        />
        <Pressable
          style={({ pressed }) => [styles.botonCamara, pressed && { opacity: 0.7 }]}
          onPress={() => router.push('/scanner')}
        >
          <Ionicons name="barcode-outline" size={22} color={COLORS.primary} />
        </Pressable>
      </View>

      {/* Chips de filtro */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollFiltros}
        contentContainerStyle={styles.filaFiltros}
      >
        {FILTROS.map(filtro => (
          <Pressable
            key={filtro}
            style={({ pressed }) => [
              styles.chipFiltro,
              filtroActivo === filtro && styles.chipFiltroActivo,
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => setFiltroActivo(filtro)}
          >
            <Text style={[styles.textoFiltro, filtroActivo === filtro && styles.textoFiltroActivo]}>
              {filtro}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Lista */}
      {isError && productos.length === 0 ? (
        <View style={styles.estadoCarga}>
          <Ionicons name="cloud-offline-outline" size={40} color={COLORS.border} />
          <Text style={styles.textoCarga}>Could not load. Check your connection.</Text>
        </View>
      ) : (isFetching || data === undefined) && productos.length === 0 ? (
        <View style={styles.estadoCarga}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.textoCarga}>Loading products...</Text>
        </View>
      ) : (
        <FlatList
          data={productos}
          keyExtractor={(item, i) => item.code || String(i)}
          renderItem={({ item }) => <ProductCard producto={item} />}
          onEndReached={handleCargarMas}
          onEndReachedThreshold={0.4}
          style={styles.lista}
          ListFooterComponent={
            isFetchingNextPage
              ? <ActivityIndicator style={styles.spinner} color={COLORS.primary} />
              : !hasNextPage && productos.length > 0
                ? <Text style={styles.finResultados}>— fin de resultados —</Text>
                : null
          }
          ListEmptyComponent={
            <View style={styles.vacio}>
              <Ionicons name="search-outline" size={40} color={COLORS.border} />
              <Text style={styles.textoVacio}>No products found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Barra superior
  barraTop: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: COLORS.white,
  },
  marcaApp: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.2,
  },

  // Encabezado con título
  encabezado: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  contador: {
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
    marginTop: 2,
    textTransform: 'uppercase',
  },

  // Búsqueda
  filaBusqueda: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    gap: 8,
  },
  inputBusqueda: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
  botonCamara: {
    padding: 4,
  },

  // Filtros
  scrollFiltros: {
    flexGrow: 0,
    flexShrink: 0,
  },
  filaFiltros: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
    alignItems: 'center',
  },
  chipFiltro: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: COLORS.white,
  },
  chipFiltroActivo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  textoFiltro: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  textoFiltroActivo: {
    color: '#fff',
    fontWeight: '600',
  },

  // Lista
  lista: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  spinner: {
    padding: 16,
  },
  finResultados: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textSecondary,
    paddingVertical: 24,
    letterSpacing: 0.5,
  },
  vacio: {
    padding: 48,
    alignItems: 'center',
    gap: 12,
  },
  textoVacio: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  estadoCarga: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  textoCarga: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
});
