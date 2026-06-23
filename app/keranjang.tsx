import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

export default function Keranjang() {
  const {
    nama,
    harga,
    levelPedas,
    request,
  } = useLocalSearchParams();

  const namaMenu = nama
    ? String(nama)
    : 'Belum ada menu dipilih';

  const hargaMenu = harga
    ? String(harga)
    : 'Rp 0';

  const level = levelPedas
    ? String(levelPedas)
    : '-';

  const catatan = request
    ? String(request)
    : '-';

  const hargaAngka = Number(
    hargaMenu.replace(/[^\d]/g, '')
  );
  const [jumlah, setJumlah] = useState(1);

const totalHarga = hargaAngka * jumlah;

  const hapusKeranjang = () => {
    Alert.alert(
      'Hapus Keranjang',
      'Yakin ingin mengosongkan keranjang?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Ya',
          onPress: () =>
            router.replace('/(tabs)/dashboard'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        🛒 Keranjang Belanja
      </Text>

      <View style={styles.card}>
        <Text style={styles.namaMenu}>
          {namaMenu}
        </Text>

        <Text style={styles.harga}>
          {hargaMenu}
        </Text>

        <Text style={styles.info}>
          🌶️ Level Pedas : {level}
        </Text>

        <Text style={styles.info}>
          📝 Request : {catatan}
        </Text>

<View
  style={{
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  }}
>
  <TouchableOpacity
    style={{
      backgroundColor: '#D32F2F',
      paddingHorizontal: 15,
      paddingVertical: 8,
      borderRadius: 8,
    }}
    onPress={() => {
      if (jumlah > 1) {
        setJumlah(jumlah - 1);
      }
    }}
  >
    <Text
      style={{
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
      }}
    >
      -
    </Text>
  </TouchableOpacity>

  <Text
    style={{
      marginHorizontal: 20,
      fontSize: 18,
      fontWeight: 'bold',
    }}
  >
    {jumlah}
  </Text>

  <TouchableOpacity
    style={{
      backgroundColor: '#4CAF50',
      paddingHorizontal: 15,
      paddingVertical: 8,
      borderRadius: 8,
    }}
    onPress={() => setJumlah(jumlah + 1)}
  >
    <Text
      style={{
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
      }}
    >
      +
    </Text>
  </TouchableOpacity>
</View>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>
          Total Pembayaran
        </Text>

<Text style={styles.total}>
  Rp {totalHarga.toLocaleString('id-ID')}
</Text>
      </View>

      <TouchableOpacity
        style={styles.checkoutButton}
        onPress={() =>
          router.push({
            pathname: '/checkout',
params: {
  nama: namaMenu,
  harga: hargaMenu,
  jumlah: jumlah,
  levelPedas: level,
  request: catatan,
},
          })
        }
      >
        <Text style={styles.checkoutText}>
          💳 Checkout
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.hapusButton}
        onPress={hapusKeranjang}
      >
        <Text style={styles.hapusText}>
          🗑️ Kosongkan Keranjang
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>
          ← Kembali
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
    padding: 15,
  },

  judul: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  namaMenu: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  harga: {
    fontSize: 18,
    color: 'green',
    marginTop: 5,
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    marginTop: 5,
  },

  totalCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  totalLabel: {
    fontSize: 16,
    color: '#666',
  },

  total: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 5,
  },

  checkoutButton: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },

  checkoutText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  hapusButton: {
    backgroundColor: '#FF9800',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  hapusText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  backButton: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#D32F2F',
  },

  backText: {
    color: '#D32F2F',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});