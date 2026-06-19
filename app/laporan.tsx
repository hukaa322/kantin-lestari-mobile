import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function Laporan() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.judul}>
        📊 Laporan Penjualan
      </Text>

      {/* Pendapatan */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          💰 Pendapatan Hari Ini
        </Text>

        <Text style={styles.nominal}>
          Rp 350.000
        </Text>
      </View>

      {/* Statistik */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📈 Statistik Penjualan
        </Text>

        <Text style={styles.info}>
          Total Transaksi : 25
        </Text>

        <Text style={styles.info}>
          Total Menu Terjual : 48
        </Text>

        <Text style={styles.info}>
          Rata-rata Pembelian : Rp 14.000
        </Text>
      </View>

      {/* Menu Terlaris */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          🔥 Menu Terlaris
        </Text>

        <Text style={styles.info}>
          🥇 Nasi Goreng (20 porsi)
        </Text>

        <Text style={styles.info}>
          🥈 Mie Tektek (15 porsi)
        </Text>

        <Text style={styles.info}>
          🥉 Es Teh (13 gelas)
        </Text>
      </View>

      {/* Ringkasan */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📋 Ringkasan
        </Text>

        <Text style={styles.info}>
          Penjualan hari ini mengalami peningkatan dibanding kemarin.
        </Text>

        <Text style={styles.info}>
          Menu yang paling diminati adalah Nasi Goreng.
        </Text>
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
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 10,
  },

  nominal: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'green',
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
  },

  footer: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
});