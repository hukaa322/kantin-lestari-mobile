import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

export default function MenuLainnya() {
  const menu = [
    ['📦 Stok Barang', '/stok'],
    ['🚚 Supplier', '/supplier'],
    ['📈 Laporan', '/laporan'],
    ['💰 Transaksi', '/transaksi'],
    ['👥 Pelanggan', '/pelanggan'],
    ['❤️ Favorit', '/favorit'],
    ['❓ Bantuan', '/bantuan'],
    ['⚙️ Pengaturan', '/pengaturan'],
    ['🔔 Notifikasi', '/notifikasi'],
    ['📝 Register', '/register'],
    ['✏️ Edit Profil', '/edit-profil'],
    ['🍜 Detail Menu', '/detail-menu'],
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        ☰ Menu Navigasi Lengkap
      </Text>

      {menu.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => router.push(item[1] as any)}
        >
          <Text style={styles.buttonText}>
            {item[0]}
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

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#C62828',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#D32F2F',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});