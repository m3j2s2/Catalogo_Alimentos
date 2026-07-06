import type { FC } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

import { COLORS } from '@/constants/Colors';
import { ScoreBadge } from '@/src/components/ScoreBadge';
import { buildRoute, ROUTES } from '@/src/navigation';
import type { Producto } from '@/src/services/productos.service';

type ProductCardProps = {
  producto: Producto;
};

export const ProductCard: FC<ProductCardProps> = ({ producto }) => {
  const router = useRouter();
  const imagen = producto.image_front_url || producto.image_url;
  const nombre = producto.product_name || 'Producto desconocido';
  const marca = producto.brands?.split(',')[0]?.trim().toUpperCase() ?? '';

  return (
    <Pressable
      style={({ pressed }) => [styles.tarjeta, pressed && { opacity: 0.75 }]}
      onPress={() => router.push(buildRoute(ROUTES.ficha, { id: producto.code }))}
    >
      <View style={styles.contenedorImagen}>
        {imagen ? (
          <Image source={{ uri: imagen }} style={styles.imagen} contentFit="contain" />
        ) : (
          <View style={styles.imagenFallback}>
            <Text style={styles.iconoFallback}>🍽️</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={2}>{nombre}</Text>
        {!!marca && <Text style={styles.marca}>{marca}</Text>}
        <View style={styles.puntuaciones}>
          {producto.nutriscore_grade && (
            <ScoreBadge etiqueta="NUTRI-SCORE" calificacion={producto.nutriscore_grade} />
          )}
          {producto.ecoscore_grade && (
            <ScoreBadge etiqueta="ECO-SCORE" calificacion={producto.ecoscore_grade} />
          )}
        </View>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 14,
  },
  contenedorImagen: {
    width: 88,
    height: 88,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagen: {
    width: '100%',
    height: '100%',
  },
  imagenFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFEFEF',
    width: '100%',
  },
  iconoFallback: {
    fontSize: 28,
    opacity: 0.4,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nombre: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
  },
  marca: {
    fontSize: 10,
    color: COLORS.textSecondary,
    letterSpacing: 0.6,
  },
  puntuaciones: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
  chevron: {
    fontSize: 26,
    color: '#CCCCCC',
    lineHeight: 30,
  },
});
