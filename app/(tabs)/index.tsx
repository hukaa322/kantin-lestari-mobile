import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { router } from 'expo-router';

export default function Profil() {
  return (
    <ScrollView style={styles.container}>

      {/* Header Profil */}
      <View style={styles.header}>
        <Text style={styles.avatar}>👩‍🍳</Text>

        <Text style={styles.nama}>
          Rini Lestari
        </Text>

        <Text style={styles.role}>
          Pemilik Kantin Lestari
        </Text>
      </View>

      {/* Biodata */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          👤 Informasi Pemilik
        </Text>

        <Text style={styles.info}>
          📞 0812-8415-6863
        </Text>

        <Text style={styles.info}>
          📍 Tangerang
        </Text>

        <Text style={styles.info}>
          🍽️ Kantin Lestari
        </Text>

        <Text style={styles.info}>
          ✅ Status : Aktif
        </Text>
      </View>

      {/* Statistik */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📊 Statistik Kantin
        </Text>

        <Text style={styles.info}>
          🍜 Total Menu : 7
        </Text>

        <Text style={styles.info}>
          🥤 Minuman : 3
        </Text>

        <Text style={styles.info}>
          🍽️ Makanan : 4
        </Text>
      </View>

{/* Menu Profil */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>
    ⚙️ Menu Profil
  </Text>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/edit-profil')}
  >
    <Text style={styles.menuText}>
      ✏️ Edit Profil
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/notifikasi')}
  >
    <Text style={styles.menuText}>
      🔔 Notifikasi
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/favorit')}
  >
    <Text style={styles.menuText}>
      ❤️ Menu Favorit
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/laporan')}
  >
    <Text style={styles.menuText}>
      📊 Laporan Penjualan
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/kontak')}
  >
    <Text style={styles.menuText}>
      📞 Hubungi Kami
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.menuButton}
    onPress={() => router.push('/tentang')}
  >
    <Text style={styles.menuText}>
      ℹ️ Tentang Aplikasi
    </Text>
  </TouchableOpacity>
</View>

      <Text style={styles.footer}>
        © 2026 Kantin Lestari
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
  },

  header: {
    backgroundColor: '#C62828',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  avatar: {
    fontSize: 70,
  },

  nama: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
  },

  role: {
    color: '#FFFFFF',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 12,
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
  },

  menuButton: {
    backgroundColor: '#D32F2F',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  menuText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  deskripsi: {
    fontSize: 15,
    lineHeight: 24,
  },

  footer: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
});