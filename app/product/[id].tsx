import {
  View, Text, Pressable, ScrollView,
  StyleSheet, ActivityIndicator, StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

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
        <Text style={styles.iconoVolver}>←</Text>
      </Pressable>
      <View style={styles.centrado}>
        <Text style={styles.textoError}>Producto no encontrado</Text>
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
  const nombre = producto.product_name || 'Producto desconocido';
  const marca = producto.brands?.split(',')[0]?.trim() ?? '';
  const favorito = esFavorito(producto.code);
  const n: Nutrientes = producto.nutriments ?? {};
  const kcal = n['energy-kcal_100g'] ?? (n.energy_100g ? n.energy_100g / 4.184 : undefined);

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
          <Text style={styles.iconoVolver}>←</Text>
        </Pressable>
        <Text style={styles.marcaTop}>Digital Epicurean</Text>
        <Pressable
          onPress={() => favorito ? quitarFavorito(producto.code) : agregarFavorito(producto)}
        >
          <Text style={[styles.iconoCorazon, favorito && styles.corazonActivo]}>
            {favorito ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagen del producto */}
        <View style={styles.contenedorImagen}>
          {imagen ? (
            <Image source={{ uri: imagen }} style={styles.imagenProducto} contentFit="contain" />
          ) : (
            <View style={styles.imagenFallback} />
          )}
        </View>

        <View style={styles.contenido}>
          {/* Nombre y marca */}
          <Text style={styles.nombreProducto}>{nombre}</Text>
          {!!marca && <Text style={styles.marcaProducto}>{marca.toUpperCase()}</Text>}

          {/* Puntuaciones */}
          <View style={styles.filaPuntuaciones}>
            <ScoreBadge etiqueta="NUTRI-SCORE" calificacion={producto.nutriscore_grade} grande />
            <ScoreBadge etiqueta="ECO-SCORE" calificacion={producto.ecoscore_grade} grande />
            {producto.nova_group != null && (
              <ScoreBadge etiqueta="NOVA" calificacion={String(producto.nova_group)} grande />
            )}
          </View>

          {/* Resumen de macros */}
          {(kcal || n.fat_100g || n.carbohydrates_100g || n.proteins_100g) ? (
            <View style={styles.filaMacros}>
              {kcal != null && (
                <View style={styles.macro}>
                  <Text style={styles.valorMacro}>{Math.round(kcal)}</Text>
                  <Text style={styles.etiquetaMacro}>kcal</Text>
                </View>
              )}
              {n.fat_100g != null && (
                <View style={styles.macro}>
                  <Text style={styles.valorMacro}>{n.fat_100g.toFixed(1)}g</Text>
                  <Text style={styles.etiquetaMacro}>Grasas</Text>
                </View>
              )}
              {n.carbohydrates_100g != null && (
                <View style={styles.macro}>
                  <Text style={styles.valorMacro}>{n.carbohydrates_100g.toFixed(1)}g</Text>
                  <Text style={styles.etiquetaMacro}>Carbos</Text>
                </View>
              )}
              {n.proteins_100g != null && (
                <View style={styles.macro}>
                  <Text style={styles.valorMacro}>{n.proteins_100g.toFixed(1)}g</Text>
                  <Text style={styles.etiquetaMacro}>Proteína</Text>
                </View>
              )}
            </View>
          ) : null}

          <View style={styles.divisor} />

          {/* Ingredientes */}
          {!!producto.ingredients_text && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>🌿 Ingredientes</Text>
              <Text style={styles.textoBloque}>{producto.ingredients_text}</Text>
            </View>
          )}

          {/* Alérgenos */}
          {listaAlergenos.length > 0 && (
            <View style={styles.cajaAlergenos}>
              <Text style={styles.tituloAlergenos}>⚠ Alérgenos</Text>
              <Text style={styles.textoAlergenos}>{listaAlergenos.join(', ')}</Text>
            </View>
          )}

          {/* Tabla nutricional */}
          {Object.values(n).some(v => v != null) && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>Valores Nutricionales (por 100g)</Text>
              <View style={styles.tablaNutricional}>
                <FilaNutriente etiqueta="Energía" valor={kcal} unidad=" kcal" />
                <FilaNutriente etiqueta="Grasas" valor={n.fat_100g} unidad="g" />
                <FilaNutriente etiqueta="de las cuales saturadas" valor={n['saturated-fat_100g']} unidad="g" sangria />
                <FilaNutriente etiqueta="Carbohidratos" valor={n.carbohydrates_100g} unidad="g" />
                <FilaNutriente etiqueta="de los cuales azúcares" valor={n.sugars_100g} unidad="g" sangria />
                <FilaNutriente etiqueta="Fibra" valor={n.fiber_100g} unidad="g" />
                <FilaNutriente etiqueta="Proteína" valor={n.proteins_100g} unidad="g" />
                <FilaNutriente etiqueta="Sal" valor={n.salt_100g} unidad="g" />
              </View>
            </View>
          )}

          {/* Categorías */}
          {listaCategorias.length > 0 && (
            <View style={styles.bloque}>
              <Text style={styles.tituloBloque}>Categorías</Text>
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
              <Text style={styles.tituloBloque}>Etiquetas</Text>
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
  iconoVolver: {
    fontSize: 22,
    color: COLORS.text,
  },
  marcaTop: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: COLORS.textSecondary,
    letterSpacing: 0.4,
  },
  iconoCorazon: {
    fontSize: 24,
    color: COLORS.border,
  },
  corazonActivo: {
    color: '#E74C3C',
  },
  contenedorImagen: {
    height: 260,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagenProducto: {
    width: '80%',
    height: '100%',
  },
  imagenFallback: {
    width: 160,
    height: 160,
    backgroundColor: '#E0E0E0',
    borderRadius: 12,
  },
  contenido: {
    padding: 20,
  },
  nombreProducto: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 28,
  },
  marcaProducto: {
    fontSize: 12,
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 16,
  },
  filaPuntuaciones: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  filaMacros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
  },
  macro: {
    alignItems: 'center',
    gap: 4,
  },
  valorMacro: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  etiquetaMacro: {
    fontSize: 11,
    color: COLORS.textSecondary,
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
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 0.5,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  textoBloque: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  cajaAlergenos: {
    backgroundColor: '#FFF4E5',
    borderLeftWidth: 3,
    borderLeftColor: '#E77825',
    borderRadius: 6,
    padding: 14,
    marginBottom: 24,
  },
  tituloAlergenos: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C0531A',
    marginBottom: 4,
  },
  textoAlergenos: {
    fontSize: 14,
    color: '#7A4010',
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
