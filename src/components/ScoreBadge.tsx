import type { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/Colors';

type ScoreBadgeProps = {
  etiqueta: string;
  calificacion?: string;
  grande?: boolean;
};

function colorCalificacion(calificacion?: string): string {
  switch (calificacion?.toLowerCase()) {
    case 'a': return COLORS.nutriScore.a;
    case 'b': return COLORS.nutriScore.b;
    case 'c': return COLORS.nutriScore.c;
    case 'd': return COLORS.nutriScore.d;
    case 'e': return COLORS.nutriScore.e;
    default:  return COLORS.nutriScore.unknown;
  }
}

export const ScoreBadge: FC<ScoreBadgeProps> = ({ etiqueta, calificacion, grande = false }) => {
  const color = colorCalificacion(calificacion);
  const texto = calificacion?.toUpperCase() ?? '?';

  return (
    <View style={styles.contenedor}>
      <Text style={[styles.etiqueta, grande && styles.etiquetaGrande]}>{etiqueta}</Text>
      <View style={[styles.badge, { backgroundColor: color }, grande && styles.badgeGrande]}>
        <Text style={[styles.letra, grande && styles.letraGrande]}>{texto}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: 2,
  },
  etiqueta: {
    fontSize: 7,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.4,
  },
  etiquetaGrande: {
    fontSize: 10,
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeGrande: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  letra: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 11,
  },
  letraGrande: {
    fontSize: 20,
  },
});
