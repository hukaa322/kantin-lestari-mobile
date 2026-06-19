import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { router } from 'expo-router';

export default function Explore() {
  const menuNavigasi = [
    { nama: '➕ Input Produk', route: '/produk/form-produk' },
    { nama: '📋 Data Produk', route: '/produk/data-produk' },
    { nama: '📂 Kategori', route: '/kategori' },
    { nama: '🎉 Promo', route: '/promo' },
    { nama: '🛒 Keranjang', route: '/keranjang' },
    { nama: '💳 Checkout', route: '/checkout' },
    { nama: '📑 Riwayat Pesanan', route: '/riwayat' },
    { nama: '📦 Stok Barang', route: '/stok' },
    { nama: '🚚 Supplier', route: '/supplier' },
    { nama: '📈 Laporan', route: '/laporan' },
    { nama: '💰 Transaksi', route: '/transaksi' },
    { nama: '👥 Pelanggan', route: '/pelanggan' },
    { nama: '❤️ Favorit', route: '/favorit' },
    { nama: '❓ Bantuan', route: '/bantuan' },
    { nama: '⚙️ Pengaturan', route: '/pengaturan' },
    { nama: '🔔 Notifikasi', route: '/notifikasi' },
    { nama: '📍 Lokasi', route: '/lokasi' },
    { nama: '📞 Kontak', route: '/kontak' },
    { nama: 'ℹ️ Tentang', route: '/tentang' },
    { nama: '📝 Register', route: '/register' },
    { nama: '✏️ Edit Profil', route: '/edit-profil' },
    { nama: '🍜 Detail Menu', route: '/detail-menu' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.judul}>
        ⚙️ Menu Navigasi
      </Text>

      <Text style={styles.subjudul}>
        Akses seluruh fitur Kantin Lestari
      </Text>

      {menuNavigasi.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => router.push(item.route as any)}
        >
          <Text style={styles.menuText}>
            {item.nama}
          </Text>
        </TouchableOpacity>
      ))}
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
    textAlign: 'center',
    color: '#C62828',
    marginTop: 10,
  },

  subjudul: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#D32F2F',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },

  menuText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});