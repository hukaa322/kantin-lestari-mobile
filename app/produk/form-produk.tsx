import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';



export default function FormProduk() {
  const [nama, setNama] = useState('');
  const [harga, setHarga] = useState('');
  const [kategori, setKategori] = useState('');

  const daftarMenu = [
    { nama: 'Nasi Goreng', harga: '15000', kategori: 'Makanan' },
    { nama: 'Mie Tektek', harga: '15000', kategori: 'Makanan' },
    { nama: 'Bihun Goreng', harga: '15000', kategori: 'Makanan' },
    { nama: 'Indomie', harga: '12000', kategori: 'Makanan' },
    { nama: 'Es Jeruk', harga: '6000', kategori: 'Minuman' },
    { nama: 'Es Teh', harga: '5000', kategori: 'Minuman' },
    { nama: 'Kopi Panas', harga: '5000', kategori: 'Minuman' },
  ];
const simpanData = async () => {
  if (!nama || !harga || !kategori) {
    Alert.alert(
      'Peringatan',
      'Semua data harus diisi'
    );
    return;
  }

  try {
    const { error } = await supabase
      .from('produk')
      .insert([
        {
          nama,
          harga,
          kategori,
        },
      ]);

    if (error) {
      Alert.alert(
        'Error',
        error.message
      );
      return;
    }
    
alert(
  `🎉 Menu ${nama} berhasil ditambahkan ke kantin`
);


    setNama('');
    setHarga('');
    setKategori('');
  } catch (error) {
    Alert.alert(
      'Error',
      'Gagal terhubung ke Supabase'
    );
  }
};


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.judul}>
        Form Produk Kantin Lestari
      </Text>

      <Text style={styles.subjudul}>
        Pilih Menu Cepat
      </Text>

      {daftarMenu.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.menuItem}
          onPress={() => {
            setNama(item.nama);
            setHarga(item.harga);
            setKategori(item.kategori);
          }}
        >
          <Text style={styles.menuText}>
            {item.nama} - Rp {item.harga}
          </Text>
        </TouchableOpacity>
      ))}

      <TextInput
        style={styles.input}
        placeholder="Nama Produk"
        value={nama}
        onChangeText={setNama}
      />

      <TextInput
        style={styles.input}
        placeholder="Harga"
        keyboardType="numeric"
        value={harga}
        onChangeText={setHarga}
      />

      <TextInput
        style={styles.input}
        placeholder="Kategori"
        value={kategori}
        onChangeText={setKategori}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={simpanData}
      >
        <Text style={styles.buttonText}>
          Simpan Data
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  subjudul: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  menuItem: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },

  menuText: {
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },

  button: {
    backgroundColor: '#2E7D32',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 30,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});