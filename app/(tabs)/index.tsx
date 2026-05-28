import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Platform, SafeAreaView } from 'react-native';

export default function AntiSleepFormScreen() {
  // State untuk menyimpan input data [cite: 37]
  const [namaPengendara, setNamaPengendara] = useState<string>('');
  const [kontakDarurat, setKontakDarurat] = useState<string>('');

  // Fungsi Event saat tombol ditekan [cite: 34, 35]
  const handleSimpanPengaturan = () => {
    // Validasi: Pastikan kedua kolom sudah diisi
    if (namaPengendara.trim() === '' || kontakDarurat.trim() === '') {
      const pesanError = 'Semua kolom harus diisi!';
      if (Platform.OS === 'web') {
        alert(`Error: ${pesanError}`);
      } else {
        Alert.alert('Error', pesanError);
      }
      return;
    }

    // Teks notifikasi yang akan ditampilkan [cite: 37]
    const pesanSukses = `Data berhasil ditambahkan!\n\nNama Pengendara: ${namaPengendara}\nKontak Darurat: ${kontakDarurat}`;

    // Jalankan notifikasi sesuai platform device agar pasti muncul [cite: 36]
    if (Platform.OS === 'web') {
      // Jika diuji lewat browser laptop (Web)
      alert(pesanSukses);
    } else {
      // Jika diuji lewat HP (Expo Go / Emulator) [cite: 9, 10, 36]
      Alert.alert('Sistem Aktif', pesanSukses);
    }

    // Reset form setelah tombol ditekan [cite: 37]
    setNamaPengendara('');
    setKontakDarurat('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.title}>🚗 Anti-Sleep Drive Setup</Text>
        <Text style={styles.subtitle}>Atur profil Anda untuk mendeteksi kantuk</Text>
        
        {/* Input 1: Nama Pengendara [cite: 12, 13] */}
        <Text style={styles.label}>Nama Pengendara</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama Anda"
          placeholderTextColor="#aaa"
          value={namaPengendara}
          onChangeText={(text: string) => setNamaPengendara(text)}
        />

        {/* Input 2: Nomor Kontak Darurat [cite: 12, 13] */}
        <Text style={styles.label}>Nomor Kontak Darurat (Keluarga)</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 081234567xxx"
          placeholderTextColor="#aaa"
          keyboardType="phone-pad"
          value={kontakDarurat}
          onChangeText={(text: string) => setKontakDarurat(text)}
        />

        {/* Button: Simpan Pengaturan [cite: 12, 14] */}
        <TouchableOpacity style={styles.button} onPress={handleSimpanPengaturan}>
          <Text style={styles.buttonText}>Aktifkan Deteksi Kantuk</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Styling Tampilan (Margin, Padding, Warna, Ukuran Teks) [cite: 40, 41, 42, 43, 44, 45]
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e', // Warna latar belakang [cite: 44]
    justifyContent: 'center',
    padding: 20, // Padding luar [cite: 43]
  },
  formCard: {
    backgroundColor: '#222831', // Warna kartu form [cite: 44]
    borderRadius: 15,
    padding: 25, // Padding dalam kartu [cite: 43]
    borderWidth: 1,
    borderColor: '#393e46',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 22, // Ukuran teks judul [cite: 45]
    fontWeight: 'bold',
    color: '#00adb5', // Warna teks neon cyan [cite: 44]
    marginBottom: 5, // Margin bawah [cite: 42]
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12, // Ukuran teks subtitle [cite: 45]
    color: '#eee', // Warna teks abu terang [cite: 44]
    marginBottom: 25, // Margin bawah [cite: 42]
    textAlign: 'center',
  },
  label: {
    fontSize: 14, // Ukuran teks label [cite: 45]
    fontWeight: '600',
    color: '#eee', // Warna teks label [cite: 44]
    marginBottom: 8, // Margin bawah [cite: 42]
  },
  input: {
    backgroundColor: '#393e46', // Warna latar input [cite: 44]
    borderWidth: 1,
    borderColor: '#4f5660',
    borderRadius: 8,
    padding: 12, // Padding komponen input [cite: 43]
    fontSize: 16, // Ukuran teks input [cite: 45]
    color: '#fff', // Warna teks ketikan [cite: 44]
    marginBottom: 20, // Margin bawah antar input [cite: 42]
  },
  button: {
    backgroundColor: '#00adb5', // Warna tombol [cite: 44]
    padding: 15, // Padding tombol [cite: 43]
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10, // Margin atas tombol [cite: 42]
  },
  buttonText: {
    color: '#fff', // Warna teks tombol [cite: 44]
    fontSize: 16, // Ukuran teks tombol [cite: 45]
    fontWeight: 'bold',
  },
});