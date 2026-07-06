import type { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/Colors';

type ScoreBadgeProps = {
  etiqueta: string;
  calificacion?: string;
  variante?: 'lista' | 'detalle';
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

export const ScoreBadge: FC<ScoreBadgeProps> = ({ etiqueta, calificacion, variante = 'lista' }) => {
  const color = colorCalificacion(calificacion);
  const texto = calificacion?.toUpperCase() ?? '?';

  if (variante === 'detalle') {
    return (
      <View style={styles.contenedorDetalle}>
        <Text style={styles.etiquetaDetalle}>{etiqueta}</Text>
        <View style={[styles.badgeDetalle, { backgroundColor: color }]}>
          <Text style={styles.letraDetalle}>{texto}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.pillLista, { backgroundColor: color }]}>
      <Text style={styles.etiquetaLista}>{etiqueta}</Text>
      <Text style={styles.letraLista}>{texto}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // lista variant
  pillLista: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: 'flex-start',
    minWidth: 72,
  },
  etiquetaLista: {
    fontSize: 8,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
    opacity: 0.9,
  },
  letraLista: {
    fontSize: 13,
    fontWeight: '800',
    color: '#fff',
    marginTop: 1,
  },

  // detalle variant
  contenedorDetalle: {
    alignItems: 'center',
    gap: 4,
  },
  etiquetaDetalle: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  badgeDetalle: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letraDetalle: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 22,
  },
});
