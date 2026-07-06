import {
  View, Text, Pressable, ScrollView,
  StyleSheet, ActivityIndicator, StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/Colors';
import { ScoreBadge } from '@/src/components/ScoreBadge';
import { useFavoritos } from '@/src/context/FavoritesContext';
import { useProducto } from '@/src/hooks/useProducto';
import type { Nutrientes } from '@/src/services/productos.service';

type FilaNutrienteProps = {
  etiqueta: string;
  valor?: number;
  unidad: string;
  sangria?: boolean;
};

function FilaNutriente({ etiqueta, valor, unidad, sangria = false }: FilaNutrienteProps) {
  if (valor == null) return null;
  return (
    <View style={[styles.filaNutriente, sangria && styles.filaNutrienteSangria]}>
      <Text style={[styles.etiquetaNutriente, sangria && styles.etiquetaNutrienteSangria]}>
        {etiqueta}
      </Text>
      <Text style={styles.valorNutriente}>{valor.toFixed(1)}{unidad}</Text>
    </View>
  );
}

function EstadoCargando() {
  return (
    <SafeAreaView style={[styles.contenedor, styles.centrado]} edges={['top']}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </SafeAreaView>
  );
}

function EstadoError({ onVolver }: { onVolver: () => void }) {
  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      <Pressable style={styles.botonVolver} onPress={onVolver}>
        <Ionicons name="arrow-back" size={22} color={COLORS.text} />
      </Pressable>
      <View style={styles.centrado}>
        <Text style={styles.textoError}>Product not found</Text>
      </View>
    </SafeAreaView>
  );
}

export default function PantallaProducto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: producto, isLoading } = useProducto(id ?? '');
  const { esFavorito, agregarFavorito, quitarFavorito } = useFavoritos();

  if (isLoading) return <EstadoCargando />;
  if (!producto) return <EstadoError onVolver={() => router.back()} />;

  const imagen = producto.image_front_url || producto.image_url;
  const nombre = producto.product_name || 'Unknown product';
  const marca = producto.brands?.split(',')[0]?.trim() ?? '';
  const favorito = esFavorito(producto.code);
  const n: Nutrientes = producto.nutriments ?? {};
  const kj = n.energy_100g;
  const kcal = n['energy-kcal_100g'] ?? (kj ? Math.round(kj / 4.184) : undefined);

  const listaAlergenos = producto.allergens
    ?.replace(/en:/g, '')
    .split(',')
    .map(a => a.trim())
    .filter(Boolean) ?? [];

  const listaCategorias = producto.categories
    ?.split(',')
    .map(c => c.trim().replace(/^en:|^fr:|^es:/g, '').replace(/-/g, ' '))
    .filter(c => !c.includes(':') && c.length > 1)
    .slice(0, 4) ?? [];

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Barra superior */}
      <View style={styles.barraTop}>
        <Pressable onPress={() => router.back()} style={styles.botonVolver}>
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </Pressable>
        <Text style={styles.marcaTop}>Digital Epicurean</Text>
        <View style={styles.botonVolver} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagen hero con fondo de color */}
        <View style={styles.contenedorImagen}>
          {imagen ? (
            <Image source={{ uri: imagen }} style={styles.imagenProducto} contentFit="contain" />
          ) : (
            <View style={styles.imagenFallback}>
              <Text style={styles.iconoFallback}>🍽️</Text>
            </View>
          )}
          {/* Botón favorito flotante */}
          <Pressable
            style={[styles.fabCorazon, favorito && styles.fabCorazonActivo]}
            onPress={() => favorito ? quitarFavorito(producto.code) : agregarFavorito(producto)}
          >
            <Ionicons
              name={favorito ? 'heart' : 'heart-outline'}
              size={22}
              color={favorito ? COLORS.white : COLORS.primary}
            />
          </Pressable>
        </View>

        <View style={styles.contenido}>
          {/* Marca y nombre */}
          {!!marca && <Text style={styles.marcaProducto}>{marca.toUpperCase()}</Text>}
          <Text style={styles.nombreProducto}>{nombre}</Text>

          {/* Puntuaciones */}
          <View style={styles.filaPuntuaciones}>
            {producto.nutriscore_grade && (
              <ScoreBadge etiqueta="NUTRI-SCORE" calificacion={producto.nutriscore_grade} variante="detalle" />
            )}
            {producto.nova_group != null && (
              <ScoreBadge etiqueta="NOVA GROUP" calificacion={String(producto.nova_group)} variante="detalle" />
            )}
            {producto.ecoscore_grade && (
              <ScoreBadge etiqueta="ECO-SCORE" calificacion={producto.ecoscore_grade} variante="detalle" />
            )}
          </View>

          {/* Macros en pills */}
          {(kj || kcal || n.fat_100g || n.proteins_100g) ? (
            <View style={styles.filaMacros}>
              {kj != null && (
                <View style={styles.pillMacro}>
                  <Text style={styles.etiquetaMacro}>ENERGY</Text>
                  <Text style={styles.valorMacro}>{Math.round(kj)} kJ</Text>
                </View>
              )}
              {kcal != null && kj == null && (
                <View style={styles.pillMacro}>
                  <Text style={styles.etiquetaMacro}>ENERGY</Text>
                  <Text style={styles.valorMacro}>{Math.round(kcal)} kcal</Text>
                </View>
              )}
              {n.fat_100g != null && (
                <View style={styles.pillMacro}>
                  <Text style={styles.etiquetaMacro}>FAT</Text>
                  <Text style={styles.valorMacro}>{n.fat_100g.toFixed(1)}g</Text>
                </View>
              )}
              {n.proteins_100g != null && (
                <View style={styles.pillMacro}>
                  <Text style={styles.etiquetaMacro}>PROTEIN</Text>
                  <Text style={styles.valorMacro}>{n.proteins_100g.toFixed(1)}g</Text>
                </View>
              )}
            </View>
          ) : null}

          <View style={styles.divisor} />

          {/* Ingredientes */}
          {!!producto.ingredients_text && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>🌿 Ingredients</Text>
              <Text style={styles.textoBloque}>{producto.ingredients_text}</Text>
            </View>
          )}

          {/* Alérgenos */}
          {listaAlergenos.length > 0 && (
            <View style={styles.cajaAlergenos}>
              <Text style={styles.tituloAlergenos}>⚠ ALLERGEN INFORMATION</Text>
              <Text style={styles.textoAlergenos}>{listaAlergenos.join(', ')}.</Text>
            </View>
          )}

          {/* Tabla nutricional */}
          {Object.values(n).some(v => v != null) && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>Nutritional Values (per 100ml)</Text>
              <View style={styles.tablaNutricional}>
                <FilaNutriente etiqueta="Energy" valor={kcal} unidad=" kcal" />
                <FilaNutriente etiqueta="Fat" valor={n.fat_100g} unidad="g" />
                <FilaNutriente etiqueta="— of which saturates" valor={n['saturated-fat_100g']} unidad="g" sangria />
                <FilaNutriente etiqueta="Carbohydrate" valor={n.carbohydrates_100g} unidad="g" />
                <FilaNutriente etiqueta="— of which sugars" valor={n.sugars_100g} unidad="g" sangria />
                <FilaNutriente etiqueta="Fibre" valor={n.fiber_100g} unidad="g" />
                <FilaNutriente etiqueta="Protein" valor={n.proteins_100g} unidad="g" />
                <FilaNutriente etiqueta="Salt" valor={n.salt_100g} unidad="g" />
              </View>
            </View>
          )}

          {/* Categorías */}
          {listaCategorias.length > 0 && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>Categories</Text>
              <View style={styles.filaEtiquetas}>
                {listaCategorias.map(cat => (
                  <View key={cat} style={styles.chipEtiqueta}>
                    <Text style={styles.textoEtiqueta}>{cat}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Etiquetas */}
          {!!producto.labels && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>Labels</Text>
              <View style={styles.filaEtiquetas}>
                {producto.labels.split(',').map(l => l.trim()).filter(Boolean).map(label => (
                  <View key={label} style={styles.chipEtiqueta}>
                    <Text style={styles.textoEtiqueta}>{label.replace(/en:/g, '')}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  centrado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Barra superior
  barraTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  botonVolver: {
    padding: 4,
  },
  marcaTop: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.2,
  },

  // Imagen hero
  contenedorImagen: {
    height: 280,
    backgroundColor: '#E07060',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagenProducto: {
    width: '75%',
    height: '90%',
  },
  imagenFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconoFallback: {
    fontSize: 64,
    opacity: 0.5,
  },
  fabCorazon: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  fabCorazonActivo: {
    backgroundColor: COLORS.primary,
  },

  // Contenido
  contenido: {
    padding: 20,
  },
  marcaProducto: {
    fontSize: 12,
    color: COLORS.primary,
    letterSpacing: 1.2,
    fontWeight: '600',
    marginBottom: 4,
  },
  nombreProducto: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 30,
    marginBottom: 18,
  },
  filaPuntuaciones: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },

  // Macro pills
  filaMacros: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  pillMacro: {
    backgroundColor: '#EAF4EA',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
  },
  etiquetaMacro: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  valorMacro: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },

  divisor: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 20,
  },
  bloque: {
    marginBottom: 24,
  },
  tituloBloque: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  textoBloque: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  cajaAlergenos: {
    backgroundColor: '#FEF0EE',
    borderRadius: 8,
    padding: 14,
    marginBottom: 24,
  },
  tituloAlergenos: {
    fontSize: 11,
    fontWeight: '700',
    color: '#CC3333',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  textoAlergenos: {
    fontSize: 14,
    color: '#7A2020',
    lineHeight: 20,
  },
  tablaNutricional: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  filaNutriente: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  filaNutrienteSangria: {
    backgroundColor: '#FAFAFA',
    paddingLeft: 26,
  },
  etiquetaNutriente: {
    fontSize: 13,
    color: COLORS.text,
  },
  etiquetaNutrienteSangria: {
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  valorNutriente: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  filaEtiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chipEtiqueta: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  textoEtiqueta: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  textoError: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});
