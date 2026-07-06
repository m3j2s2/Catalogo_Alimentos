import { ScrollView, View, Text, Pressable, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';


import { COLORS } from '@/constants/Colors';
import { categorias } from '@/src/data/categorias';
import { sabores } from '@/src/data/sabores';
import { marcas } from '@/src/data/marcas';

export default function PantallaInicio() {
  const router = useRouter();

  function irABuscar(params: { category?: string; label?: string; brand?: string }) {
    router.push({ pathname: '/(tabs)/search', params });
  }

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContenido}>

        {/* Encabezado */}
        <View style={styles.encabezado}>
          <Text style={styles.marcaApp}>Digital Epicurean</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroSub}>CURATED FLAVORS</Text>
          <Text style={styles.heroTitulo}>
            The art of{' '}
            <Text style={styles.heroItalica}>conscious{'\n'}discovery.</Text>
          </Text>
        </View>

        {/* Categorías */}
        <View style={styles.seccion}>
          <View style={styles.filaTituloSeccion}>
            <Text style={styles.tituloSeccion}>Categories</Text>
            <Pressable onPress={() => irABuscar({})}>
              <Text style={styles.verTodo}>View Library</Text>
            </Pressable>
          </View>
          <View style={styles.grilla}>
            {categorias.map(cat => (
              <Pressable
                key={cat.id}
                style={({ pressed }) => [
                  styles.tarjetaCategoria,
                  { backgroundColor: cat.color },
                  pressed && { opacity: 0.82 },
                ]}
                onPress={() => irABuscar({ category: cat.id })}
              >
                <Text style={styles.iconoCategoria}>{cat.icono}</Text>
                <Text style={styles.nombreCategoria}>{cat.nombre}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Refine by Taste */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Refine by Taste</Text>
          <View style={styles.chipswrap}>
            {sabores.map(sabor => (
              <Pressable
                key={sabor}
                style={({ pressed }) => [styles.chipSabor, pressed && { opacity: 0.7 }]}
                onPress={() => irABuscar({ label: sabor })}
              >
                <Text style={styles.textoSabor}>{sabor}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Marcas Globales */}
        <View style={[styles.seccion, styles.ultimaSeccion]}>
          <Text style={styles.tituloSeccion}>Global Brands</Text>
          <Text style={styles.subtituloSeccion}>Explored through the lens of quality.</Text>
          <View style={styles.grillaMarcas}>
            {marcas.map(marca => (
              <Pressable
                key={marca.id}
                style={({ pressed }) => [styles.tarjetaMarca, pressed && { opacity: 0.75 }]}
                onPress={() => irABuscar({ brand: marca.id })}
              >
                {marca.color ? (
                  <View style={[styles.logoCirculo, { backgroundColor: marca.color }]}>
                    <Text style={styles.logoInicial}>{marca.nombre[0].toUpperCase()}</Text>
                  </View>
                ) : null}
                <Text style={styles.nombreMarca}>{marca.nombre}</Text>
              </Pressable>
            ))}
          </View>
        </View>

      </ScrollView>

      {/* FAB búsqueda */}
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85 }]}
        onPress={() => router.push('/(tabs)/search')}
      >
        <Ionicons name="search" size={22} color={COLORS.white} />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContenido: {
    paddingBottom: 100,
  },

  // Encabezado
  encabezado: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    alignItems: 'center',
  },
  marcaApp: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.2,
  },

  // Hero
  hero: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  heroSub: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  heroTitulo: {
    fontSize: 28,
    fontWeight: '300',
    color: COLORS.text,
    lineHeight: 36,
  },
  heroItalica: {
    fontStyle: 'italic',
    fontWeight: '300',
    color: COLORS.text,
  },

  // Secciones
  seccion: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  ultimaSeccion: {
    marginBottom: 20,
  },
  filaTituloSeccion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  tituloSeccion: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  verTodo: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '500',
  },
  subtituloSeccion: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: -4,
    marginBottom: 16,
  },

  // Grilla categorías
  grilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tarjetaCategoria: {
    width: '47.5%',
    height: 110,
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-between',
  },
  iconoCategoria: {
    fontSize: 22,
    alignSelf: 'flex-end',
    opacity: 0.85,
  },
  nombreCategoria: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  // Chips sabores
  chipswrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chipSabor: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  textoSabor: {
    fontSize: 13,
    color: COLORS.text,
  },

  // Grilla marcas
  grillaMarcas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tarjetaMarca: {
    width: '46%',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoCirculo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInicial: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  nombreMarca: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
    textAlign: 'center',
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 22,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
});
