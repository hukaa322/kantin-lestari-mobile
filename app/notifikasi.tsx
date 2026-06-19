import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function Notifikasi() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.judul}>
        🔔 Notifikasi
      </Text>

      <View style={styles.card}>
        <Text style={styles.judulNotif}>
          🎉 Promo Hari Ini
        </Text>

        <Text>
          Paket Hemat Nasi Goreng + Es Teh hanya Rp 18.000
        </Text>

        <Text style={styles.waktu}>
          10 menit yang lalu
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.judulNotif}>
          ✅ Pesanan Berhasil
        </Text>

        <Text>
          Pesanan Anda telah diterima oleh Kantin Lestari.
        </Text>

        <Text style={styles.waktu}>
          1 jam yang lalu
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.judulNotif}>
          🍜 Menu Baru
        </Text>

        <Text>
          Mie Tektek Spesial sekarang tersedia.
        </Text>

        <Text style={styles.waktu}>
          Kemarin
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#FFF5F5',
    padding:15,
  },

  judul:{
    fontSize:28,
    fontWeight:'bold',
    color:'#C62828',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#FFFFFF',
    padding:15,
    borderRadius:15,
    marginBottom:15,
    elevation:3,
  },

  judulNotif:{
    fontSize:18,
    fontWeight:'bold',
    color:'#C62828',
    marginBottom:8,
  },

  waktu:{
    marginTop:10,
    color:'#888',
    fontSize:12,
  },
});