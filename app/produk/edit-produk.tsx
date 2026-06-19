import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function EditProduk() {
  const params = useLocalSearchParams();

  const [nama, setNama] = useState(
    params.nama?.toString() || ''
  );

  const [harga, setHarga] = useState(
    params.harga?.toString() || ''
  );

  const [kategori, setKategori] = useState(
    params.kategori?.toString() || ''
  );

const simpanPerubahan = async () => {
console.log('ID:', params.id);

const { error } = await supabase
.from('produk')
.update({
nama,
harga,
kategori,
})
.eq('id', params.id);

console.log('ERROR UPDATE:', error);

if (error) {
alert(error.message);
return;
}

alert('🎉 Produk berhasil diperbarui');

router.push('/produk/data-produk');
};


  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        ✏️ Edit Produk
      </Text>

      <TextInput
        style={styles.input}
        value={nama}
        onChangeText={setNama}
        placeholder="Nama Produk"
      />

      <TextInput
        style={styles.input}
        value={harga}
        onChangeText={setHarga}
        placeholder="Harga"
      />

      <TextInput
        style={styles.input}
        value={kategori}
        onChangeText={setKategori}
        placeholder="Kategori"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={simpanPerubahan}
      >
        <Text style={styles.buttonText}>
          Simpan Perubahan
        </Text>
      </TouchableOpacity>
    </View>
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
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#1976D2',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});