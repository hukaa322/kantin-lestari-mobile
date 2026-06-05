import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';

interface KulinerData {
  nama: string;
  harga: string;
  restoran: string;
  kategori: string;
}

export default function FormKulinerScreen() {
  const [namaMakanan, setNamaMakanan] = useState<string>('');
  const [hargaMakanan, setHargaMakanan] = useState<string>('');
  const [namaResto, setNamaResto] = useState<string>('');
  const [kategoriMenu, setKategoriMenu] = useState<string>('');
  const [savedData, setSavedData] = useState<KulinerData | null>(null);

const handleSimpan = () => {
    if (!namaMakanan || !hargaMakanan || !namaResto || !kategoriMenu) {
      // Pengecekan pop-up untuk mode Web browser & Mobile
      if (typeof window !== 'undefined' && Alert.OS === 'web') {
        alert("Semua kolom form wajib diisi!");
      } else {
        Alert.alert("Error", "Semua kolom form wajib diisi!");
      }
      return;
    }

    setSavedData({
      nama: namaMakanan,
      harga: hargaMakanan,
      restoran: namaResto,
      kategori: kategoriMenu
    });

    // Pop-up Sukses untuk mode Web browser & Mobile
    alert("Sukses! Menu makanan baru berhasil ditambahkan!");
    
    setNamaMakanan('');
    setHargaMakanan('');
    setNamaResto('');
    setKategoriMenu('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        <Text style={styles.title}>Food Express Manager</Text>
        <Text style={styles.subtitle}>Form Tambah Menu Kuliner Baru</Text>
        
        <View style={styles.cardForm}>
          <Text style={styles.label}>Nama Makanan / Minuman</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Contoh: Mie Gacoan Level 3" 
            value={namaMakanan}
            onChangeText={(text) => setNamaMakanan(text)}
          />

          <Text style={styles.label}>Harga Jual (Rp)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Contoh: 15000" 
            keyboardType="numeric"
            value={hargaMakanan}
            onChangeText={(text) => setHargaMakanan(text)}
          />

          <Text style={styles.label}>Nama Restoran / Merchant</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Contoh: Kedai Makanan Lezat" 
            value={namaResto}
            onChangeText={(text) => setNamaResto(text)}
          />

          <Text style={styles.label}>Kategori Menu</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Contoh: Makanan Berat / Camilan / Minuman" 
            value={kategoriMenu}
            onChangeText={(text) => setKategoriMenu(text)}
          />

          <TouchableOpacity style={styles.buttonSimpan} onPress={handleSimpan}>
            <Text style={styles.buttonText}>Tambahkan Menu</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Menu Yang Baru Kamu Tambahkan</Text>
        
        {savedData ? (
          <View style={styles.cardHasil}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>MENU AKTIF</Text>
            </View>
            <Text style={styles.textHasil}><Text style={styles.bold}>Nama Menu:</Text> {savedData.nama}</Text>
            <Text style={styles.textHasil}><Text style={styles.bold}>Harga:</Text> Rp {savedData.harga}</Text>
            <Text style={styles.textHasil}><Text style={styles.bold}>Restoran:</Text> {savedData.restoran}</Text>
            <Text style={styles.textHasil}><Text style={styles.bold}>Kategori:</Text> {savedData.kategori}</Text>
          </View>
        ) : (
          <View style={styles.cardKosong}>
            <Text style={styles.textKosong}>Belum ada menu kuliner baru yang kamu simpan.</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContainer: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign: 'center', marginTop: 10 },
  subtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginBottom: 20 },
  cardForm: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, elevation: 3, marginBottom: 25 },
  label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 10, fontSize: 14, backgroundColor: '#F8FAFC' },
  buttonSimpan: { backgroundColor: '#EA580C', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginBottom: 12 },
  cardHasil: { backgroundColor: '#FFEDD5', borderLeftWidth: 5, borderLeftColor: '#EA580C', borderRadius: 8, padding: 16, marginBottom: 20 },
  statusBadge: { backgroundColor: '#EA580C', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 10 },
  statusText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  textHasil: { fontSize: 14, color: '#7C2D12', marginBottom: 5 },
  bold: { fontWeight: 'bold' },
  cardKosong: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: '#CBD5E1' },
  textKosong: { color: '#64748B', fontSize: 14 },
});