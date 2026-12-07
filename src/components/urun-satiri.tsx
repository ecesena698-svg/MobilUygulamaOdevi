import { Pressable, StyleSheet, Text, View } from 'react-native';

type UrunSatiriProps = {
  ad: string;
  fiyat: number;
  altin: number;
  onSatinAl: () => void;
};

export function UrunSatiri({ ad, fiyat, altin, onSatinAl }: UrunSatiriProps) {
  const yetmiyor = altin < fiyat;

  return (
    <View style={styles.satir}>
      <View style={styles.bilgi}>
        <Text style={styles.ad}>{ad}</Text>
        <Text style={[styles.fiyat, yetmiyor && styles.yetersizFiyat]}>{fiyat} altın</Text>
        {yetmiyor && <Text style={styles.eksik}>{fiyat - altin} altın eksik</Text>}
      </View>
      <Pressable
        onPress={onSatinAl}
        disabled={yetmiyor}
        style={[styles.buton, yetmiyor && styles.pasifButon]}
      >
        <Text style={styles.butonYazi}>Satın Al</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 12, borderRadius: 10, marginBottom: 8 },
  bilgi: { flex: 1 },
  ad: { fontSize: 16 },
  fiyat: { color: '#b8860b', fontWeight: 'bold', marginTop: 2 },
  yetersizFiyat: { color: '#c9372c' },
  eksik: { color: '#c9372c', fontSize: 12, marginTop: 2 },
  buton: { backgroundColor: '#22a06b', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14 },
  pasifButon: { backgroundColor: '#b0b7c3' },
  butonYazi: { color: 'white', fontWeight: 'bold' },
});
