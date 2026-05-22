import { useState } from 'react';
import {
  View, Text, TextInput, FlatList, Pressable,
  StyleSheet, ActivityIndicator, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import { COLORS } from '@/constants/Colors';
import { ProductCard } from '@/src/components/ProductCard';
import { useProductos } from '@/src/hooks/useProductos';

const ETIQUETAS_FILTRO: Record<string, string> = {
  'Orgánico':      'organic',
  'Vegano':        'vegan',
  'Vegetariano':   'vegetarian',
  'Sin gluten':    'gluten-free',
  'Sin azúcar':    'no-added-sugar',
};

const FILTROS = ['Todos', ...Object.keys(ETIQUETAS_FILTRO)];

export default function PantallaBuscar() {
  const params = useLocalSearchParams<{
    query?: string;
    category?: string;
    brand?: string;
  }>();

  const [texto, setTexto] = useState(params.query ?? '');
  const [filtroActivo, setFiltroActivo] = useState('Todos');
  const [queryActual, setQueryActual] = useState(params.query ?? '');

  const etiquetaTag = filtroActivo === 'Todos' ? undefined : ETIQUETAS_FILTRO[filtroActivo];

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
      : queryActual || 'Todos los alimentos';

  function handleSubmit() {
    setFiltroActivo('Todos');
    setQueryActual(texto);
  }

  function handleFiltro(filtro: string) {
    setFiltroActivo(filtro);
  }

  function handleCargarMas() {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      {/* Encabezado */}
      <View style={styles.encabezado}>
        <Text style={styles.titulo} numberOfLines={1}>{tituloPantalla}</Text>
        <Text style={styles.contador}>{total.toLocaleString()} PRODUCTOS ENCONTRADOS</Text>
      </View>

      {/* Barra de búsqueda */}
      <View style={styles.filaBusqueda}>
        <Text style={styles.iconoBusqueda}>🔍</Text>
        <TextInput
          style={styles.inputBusqueda}
          placeholder="Buscar jugos, gaseosas, tés..."
          placeholderTextColor="#AAAAAA"
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
        />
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
            onPress={() => handleFiltro(filtro)}
          >
            <Text style={[styles.textoFiltro, filtroActivo === filtro && styles.textoFiltroActivo]}>
              {filtro}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Lista de productos */}
      {isError && productos.length === 0 ? (
        <View style={styles.estadoCarga}>
          <Text style={styles.textoCarga}>No se pudo cargar. Revisá tu conexión.</Text>
        </View>
      ) : (isFetching || data === undefined) && productos.length === 0 ? (
        <View style={styles.estadoCarga}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.textoCarga}>Buscando productos...</Text>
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
              : null
          }
          ListEmptyComponent={
            <View style={styles.vacio}>
              <Text style={styles.textoVacio}>No se encontraron productos</Text>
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
  encabezado: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  contador: {
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    marginTop: 2,
  },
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
  iconoBusqueda: {
    fontSize: 16,
  },
  inputBusqueda: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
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
    borderColor: COLORS.border,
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
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  textoFiltroActivo: {
    color: '#fff',
    fontWeight: '600',
  },
  lista: {
    flex: 1,
  },
  spinner: {
    padding: 16,
  },
  vacio: {
    padding: 40,
    alignItems: 'center',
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
