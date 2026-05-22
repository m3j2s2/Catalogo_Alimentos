import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/Colors';
import { useFavoritos } from '@/src/context/FavoritesContext';
import { ProductCard } from '@/src/components/ProductCard';

export default function PantallaFavoritos() {
  const { favoritos } = useFavoritos();

  return (
    <SafeAreaView style={styles.contenedor} edges={['top']}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Favoritos</Text>
        <Text style={styles.contador}>{favoritos.length} GUARDADOS</Text>
      </View>

      <FlatList
        data={favoritos}
        keyExtractor={item => item.code}
        renderItem={({ item }) => <ProductCard producto={item} />}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={styles.iconoVacio}>♡</Text>
            <Text style={styles.tituloVacio}>Aún no hay favoritos</Text>
            <Text style={styles.subtituloVacio}>
              Tocá el corazón en cualquier producto para guardarlo aquí.
            </Text>
          </View>
        }
      />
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
    paddingBottom: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },
  contador: {
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  vacio: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  iconoVacio: {
    fontSize: 52,
    color: COLORS.border,
    marginBottom: 16,
  },
  tituloVacio: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  subtituloVacio: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
