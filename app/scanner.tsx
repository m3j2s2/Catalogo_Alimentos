import { useCallback, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@/constants/Colors';
import { buildRoute, ROUTES } from '@/src/navigation';

const { width: ANCHO } = Dimensions.get('window');
const VISOR_SIZE = ANCHO * 0.68;

export default function PantallaEscaner() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const escaneadoRef = useRef(false);

  const handleBarcode = useCallback(({ data }: { data: string }) => {
    if (escaneadoRef.current) return;
    escaneadoRef.current = true;
    router.replace(buildRoute(ROUTES.ficha, { id: data }));
  }, [router]);

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <View style={styles.sinPermiso}>
        <SafeAreaView edges={['top']}>
          <Pressable style={styles.botonVolver} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </Pressable>
        </SafeAreaView>
        <View style={styles.centrado}>
          <Ionicons name="camera-outline" size={72} color="rgba(255,255,255,0.35)" />
          <Text style={styles.textoPermiso}>
            Camera access is required{'\n'}to scan product barcodes
          </Text>
          <Pressable style={styles.botonPermiso} onPress={requestPermission}>
            <Text style={styles.textoBotonPermiso}>Allow Camera</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'qr', 'code128'],
        }}
        onBarcodeScanned={handleBarcode}
      />

      {/* Overlay con visor transparente */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View style={styles.oscuroArriba} />
        <View style={styles.filaVisor}>
          <View style={styles.oscuroLateral} />
          <View style={styles.visor}>
            <View style={[styles.esquina, { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 }]} />
            <View style={[styles.esquina, { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 }]} />
            <View style={[styles.esquina, { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 }]} />
            <View style={[styles.esquina, { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 }]} />
          </View>
          <View style={styles.oscuroLateral} />
        </View>
        <View style={styles.oscuroAbajo} />
      </View>

      {/* Controles UI */}
      <SafeAreaView style={StyleSheet.absoluteFill} edges={['top', 'bottom']} pointerEvents="box-none">
        <View style={styles.barraTop}>
          <Pressable style={styles.botonVolver} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </Pressable>
          <Text style={styles.tituloEscaner}>Scan Barcode</Text>
          <View style={styles.botonVolver} />
        </View>
        <View style={{ flex: 1 }} />
        <Text style={styles.instruccion}>
          Point the camera at an EAN-13, UPC or QR barcode
        </Text>
        <View style={{ height: 40 }} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#000',
  },
  sinPermiso: {
    flex: 1,
    backgroundColor: '#111',
  },
  centrado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },

  // Overlay
  oscuroArriba: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.62)',
  },
  filaVisor: {
    flexDirection: 'row',
    height: VISOR_SIZE,
  },
  oscuroLateral: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.62)',
  },
  visor: {
    width: VISOR_SIZE,
    height: VISOR_SIZE,
  },
  oscuroAbajo: {
    flex: 1.4,
    backgroundColor: 'rgba(0,0,0,0.62)',
  },
  esquina: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#fff',
    borderWidth: 3,
    borderRadius: 2,
  },

  // UI controls
  barraTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 4,
  },
  botonVolver: {
    padding: 12,
    width: 46,
  },
  tituloEscaner: {
    flex: 1,
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  instruccion: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 48,
    lineHeight: 20,
  },

  // Permiso
  textoPermiso: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 32,
    lineHeight: 26,
  },
  botonPermiso: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 10,
  },
  textoBotonPermiso: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
