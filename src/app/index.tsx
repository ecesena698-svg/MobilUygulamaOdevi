import { useState } from 'react';
import { FlatList, SectionList, StyleSheet, Text, View } from 'react-native';

import { UrunSatiri } from '@/components/urun-satiri';

type Urun = {
  id: number;
  ad: string;
  fiyat: number;
};

type CantaEsyasi = {
  id: string;
  ad: string;
};

const magaza = [
  {
    title: 'Silahlar',
    data: [
      { id: 1, ad: 'Ejder Kılıcı', fiyat: 300 },
      { id: 2, ad: 'Gölge Hançeri', fiyat: 150 },
      { id: 3, ad: 'Ateş Asası', fiyat: 250 },
    ],
  },
  {
    title: 'Zırhlar',
    data: [
      { id: 4, ad: 'Demir Zırh', fiyat: 200 },
      { id: 5, ad: 'Elf Pelerini', fiyat: 120 },
    ],
  },
  {
    title: 'Şişeler',
    data: [
      { id: 6, ad: 'Can Şişesi', fiyat: 30 },
      { id: 7, ad: 'Mana Şişesi', fiyat: 40 },
    ],
  },
];

export default function MagazaEkrani() {
  const [altin, setAltin] = useState(500);
  const [canta, setCanta] = useState<CantaEsyasi[]>([]);

  function satinAl(urun: Urun) {
    if (altin < urun.fiyat) {
      return;
    }
    const yeniEsya = { id: `${urun.id}-${Date.now()}`, ad: urun.ad };
    setAltin(altin - urun.fiyat);
    setCanta([...canta, yeniEsya]);
  }

  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>Mağaza</Text>
      <Text style={styles.altin}>Altının: {altin}</Text>

      <SectionList
        style={styles.magaza}
        sections={magaza}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <UrunSatiri
            ad={item.ad}
            fiyat={item.fiyat}
            altin={altin}
            onSatinAl={() => satinAl(item)}
          />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.bolumBaslik}>{section.title}</Text>
        )}
      />

      <Text style={styles.cantaBaslik}>Çantam ({canta.length})</Text>
      <FlatList
        style={styles.canta}
        data={canta}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.cantaEsya}>{item.ad}</Text>}
        ListEmptyComponent={<Text style={styles.bos}>Çantan boş. Bir şeyler satın al!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: '#f4f6fb', paddingTop: 60, paddingHorizontal: 16 },
  baslik: { fontSize: 26, fontWeight: 'bold' },
  altin: { fontSize: 18, fontWeight: 'bold', color: '#b8860b', marginTop: 4, marginBottom: 12 },
  magaza: { flex: 2 },
  bolumBaslik: { fontSize: 18, fontWeight: 'bold', backgroundColor: '#eef3ff', padding: 8, marginBottom: 8 },
  cantaBaslik: { fontSize: 20, fontWeight: 'bold', marginTop: 12, marginBottom: 8 },
  canta: { flex: 1 },
  cantaEsya: { fontSize: 16, backgroundColor: 'white', padding: 10, borderRadius: 8, marginBottom: 6 },
  bos: { textAlign: 'center', color: 'gray', marginTop: 16 },
});
