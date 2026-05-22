import { ScrollView, View, Text, Pressable, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { COLORS } from '@/constants/Colors';
import { categorias } from '@/src/data/categorias';
import { sabores } from '@/src/data/sabores';
import { marcas } from '@/src/data/marcas';

export default function PantallaInicio() {
  const router = useRouter();

  function irABuscar(params: { category?: string; query?: string; brand?: string }) {
    router.push({ pathname: '/(tabs)/search', params });
  }

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Encabezado */}
        <View style={styles.encabezado}>
          <Text style={styles.tituloEncabezado}>INICIO</Text>
          <Pressable onPress={() => irABuscar({ query: '' })}>
            <Text style={styles.iconoEncabezado}>⊞</Text>
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroSub}>Digital Epicurean</Text>
          <Text style={styles.heroTitulo}>
            El arte del{'\n'}
            <Text style={styles.heroItalica}>descubrimiento{'\n'}consciente.</Text>
          </Text>
        </View>

        {/* Categorías */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Categorías</Text>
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
                <Text style={styles.nombreCategoria}>{cat.nombre}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Por Sabor */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Por Sabor</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filaChips}>
            {sabores.map(sabor => (
              <Pressable
                key={sabor}
                style={({ pressed }) => [styles.chipSabor, pressed && { opacity: 0.7 }]}
                onPress={() => irABuscar({ query: sabor })}
              >
                <Text style={styles.textoSabor}>{sabor}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Marcas Globales */}
        <View style={[styles.seccion, styles.ultimaSeccion]}>
          <Text style={styles.tituloSeccion}>Marcas Globales</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filaChips}>
            {marcas.map(marca => (
              <Pressable
                key={marca}
                style={({ pressed }) => [styles.tarjetaMarca, pressed && { opacity: 0.7 }]}
                onPress={() => irABuscar({ brand: marca })}
              >
                <Text style={styles.textoMarca}>{marca}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

      </ScrollView>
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
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  tituloEncabezado: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.text,
  },
  iconoEncabezado: {
    fontSize: 22,
    color: COLORS.text,
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
  },
  heroSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  heroTitulo: {
    fontSize: 30,
    fontWeight: '300',
    color: COLORS.text,
    lineHeight: 38,
  },
  heroItalica: {
    fontStyle: 'italic',
    fontWeight: '300',
  },
  seccion: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  ultimaSeccion: {
    marginBottom: 40,
  },
  tituloSeccion: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.text,
    marginBottom: 14,
    textTransform: 'uppercase',
  },
  grilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tarjetaCategoria: {
    width: '47.5%',
    height: 80,
    borderRadius: 10,
    justifyContent: 'flex-end',
    padding: 12,
  },
  nombreCategoria: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  filaChips: {
    gap: 8,
    paddingRight: 20,
  },
  chipSabor: {
    borderWidth: 1,
    borderColor: COLORS.text,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  textoSabor: {
    fontSize: 13,
    color: COLORS.text,
    textTransform: 'lowercase',
  },
  tarjetaMarca: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  textoMarca: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
  },
});
