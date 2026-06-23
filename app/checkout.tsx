import React from 'react';
import { supabase } from '../lib/supabase';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  ScrollView,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

export default function Checkout() {
const {
  nama,
  harga,
  jumlah,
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
const qty = jumlah
  ? Number(jumlah)
  : 1;

const hargaAngka = Number(
  hargaMenu.replace(/[^\d]/g, '')
);

const totalBayar =
  hargaAngka * qty;

  const simpanPesanan = async () => {
  const { error } = await supabase
    .from('pesanan')
    .insert({
      nama_produk: namaMenu,
      harga: hargaAngka,
      jumlah: qty,
      total: totalBayar,
      level_pedas: level,
      catatan: catatan,
    });

  if (error) {
    Alert.alert(
      'Error',
      error.message
    );
    return false;
  }

  return true;
};

  const pesanWhatsApp = async () => {

  const berhasil =
    await simpanPesanan();

  if (!berhasil) return;
    const nomor = '6288801394992';

    const pesan = `Halo Kantin Lestari,

Saya ingin memesan:

🍽️ Menu : ${namaMenu}

🌶️ Level Pedas : ${level}

📝 Request :
${catatan}

📦 Jumlah : ${qty}

💰 Total : Rp ${totalBayar.toLocaleString('id-ID')}

Terima kasih.`;

    const url =
      `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Error',
        'WhatsApp tidak ditemukan.'
      );
    }
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.judul}>
        💳 Checkout
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Pesanan
        </Text>

        <Text style={styles.item}>
          {namaMenu}
        </Text>

        <Text style={styles.item}>
          🌶️ Level Pedas : {level}
        </Text>

        <Text style={styles.item}>
          📝 Request : {catatan}
        </Text>
        <Text style={styles.item}>
  📦 Jumlah : {qty}
</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Ringkasan Pembayaran
        </Text>

        <Text style={styles.item}>
          {namaMenu}
        </Text>

<Text style={styles.total}>
  Rp {totalBayar.toLocaleString('id-ID')}
</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Metode Pemesanan
        </Text>

        <Text style={styles.item}>
          WhatsApp
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={pesanWhatsApp}
      >
        <Text style={styles.buttonText}>
          📱 Pesan via WhatsApp
        </Text>
      </TouchableOpacity>

    </ScrollView>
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
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 10,
  },

  item: {
    fontSize: 16,
    marginBottom: 5,
  },

  total: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 10,
  },

  button: {
    backgroundColor: '#25D366',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 30,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});