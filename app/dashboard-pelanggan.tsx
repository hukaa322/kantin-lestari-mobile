import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Linking } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';

import { router } from 'expo-router';

export default function DashboardPelanggan() {
  const [produkDb, setProdukDb] = useState<any[]>([]);
const [search, setSearch] = useState('');
useEffect(() => {
  loadProduk();
}, []);

const loadProduk = async () => {
  const { data, error } = await supabase
    .from('produk')
    .select('*');

  if (!error) {
    setProdukDb(data || []);
  }
};
const filteredProduk = produkDb.filter((item) =>
  item.nama
    ?.toLowerCase()
    .includes(search.toLowerCase())
);
const menu = [
  {
    nama: '🍜 Nasi Goreng',
    harga: 'Rp 15.000',
    rating: '⭐ 4.9',
    kategori: 'Makanan',
    gambar: require('../assets/images/nasigoreng.jpg'),
  },
  {
    nama: '🍜 Mie Tektek',
    harga: 'Rp 15.000',
    rating: '⭐ 4.8',
    kategori: 'Makanan',
    gambar: require('../assets/images/mietektek.jpg'),
  },
  {
    nama: '🍜 Bihun Goreng',
    harga: 'Rp 15.000',
    rating: '⭐ 4.7',
    kategori: 'Makanan',
    gambar: require('../assets/images/bihun.jpg'),
  },
  {
    nama: '🍜 Indomie',
    harga: 'Rp 12.000',
    rating: '⭐ 4.8',
    kategori: 'Makanan',
    gambar: require('../assets/images/indomie.jpg'),
  },
  {
    nama: '🥤 Es Jeruk',
    harga: 'Rp 6.000',
    rating: '⭐ 4.9',
    kategori: 'Minuman',
    gambar: require('../assets/images/esjeruk.jpg'),
  },
  {
    nama: '🥤 Es Teh',
    harga: 'Rp 5.000',
    rating: '⭐ 5.0',
    kategori: 'Minuman',
    gambar: require('../assets/images/esteh.jpg'),
  },
  {
    nama: '☕ Kopi Panas',
    harga: 'Rp 5.000',
    rating: '⭐ 4.8',
    kategori: 'Minuman',
    gambar: require('../assets/images/kopi.jpg'),
  },
];


const bukaMaps = () => {
  Linking.openURL(
    'https://www.google.com/maps?q=Sekolah+Tarsisius+Vireta+Pasar+Kemis+Tangerang'
  );
};
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.logo}>🍽️</Text>

        <View style={styles.infoCard}>
  <Text style={styles.cardTitle}>
    🎊 Selamat Datang Pelanggan
  </Text>

  <Text style={styles.cardText}>
    Nikmati makanan dan minuman favoritmu dengan harga terjangkau.
  </Text>

  <Text style={styles.cardText}>
    🍜 Menu Lengkap
  </Text>

  <Text style={styles.cardText}>
    🥤 Minuman Segar
  </Text>

  <Text style={styles.cardText}>
    🔥 Promo Setiap Hari
  </Text>
</View>

        <Text style={styles.judul}>
          KANTIN LESTARI
        </Text>

        <Text style={styles.subjudul}>
          Makanan Enak, Harga Bersahabat
        </Text>
      </View>

      <View style={styles.promoCard}>
        <Text style={styles.promoJudul}>
          🔥 Promo Hari Ini
        </Text>

        <Text style={styles.promoIsi}>
          Paket Hemat
        </Text>

        <Text style={styles.promoIsi}>
          Nasi Goreng + Es Teh
        </Text>

        <Text style={styles.promoHarga}>
          Rp 18.000
        </Text>
      </View>

      <View style={styles.statistik}>
        <Text style={styles.cardTitle}>
          📊 Statistik Kantin
        </Text>

        <Text style={styles.cardText}>
          Jumlah Produk : {produkDb.length}
        </Text>

<Text style={styles.cardText}>
  Makanan : {
    produkDb.filter(
      (item) => item.kategori === 'Makanan'
    ).length
  }
</Text>

<Text style={styles.cardText}>
  Minuman : {
    produkDb.filter(
      (item) => item.kategori === 'Minuman'
    ).length
  }
</Text>
      </View>

      <Text style={styles.menuTitle}>
        🍽️ Daftar Menu
      </Text>
      <TextInput
  style={{
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  }}
  placeholder="🔍 Cari produk..."
  value={search}
  onChangeText={setSearch}
/>

<Text
  style={{
    marginHorizontal: 15,
    marginBottom: 10,
    color: '#666',
  }}
>
  Ditemukan {filteredProduk.length} produk
</Text>
<View style={styles.infoCard}>
  <Text style={styles.cardTitle}>
    🔥 Menu Terlaris Hari Ini
  </Text>

  <Text style={styles.cardText}>
    🥇 Nasi Goreng
  </Text>

  <Text style={styles.cardText}>
    🥈 Mie Tektek
  </Text>

  <Text style={styles.cardText}>
    🥉 Es Teh
  </Text>
</View>
  {menu.map((item, index) => (
<View key={index} style={styles.menuCard}>

  <Image
    source={item.gambar}
    style={styles.menuImage}
  />

  <View style={styles.badgeContainer}>
      <Text style={styles.badge}>
        {item.kategori}
      </Text>
    </View>

    <Text style={styles.menuNama}>
      {item.nama}
    </Text>

    <Text style={styles.menuHarga}>
      {item.harga}
    </Text>

    <Text style={styles.rating}>
      {item.rating}
    </Text>

<TouchableOpacity
  style={styles.pesanButton}
  onPress={() =>
    router.push({
      pathname: '/detail-menu',
      params: {
        nama: item.nama,
        harga: item.harga,
      },
    })
  }
>
            <Text style={styles.pesanText}>
              Pesan
            </Text>
          </TouchableOpacity>

        </View>
      ))}

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          🏫 Informasi Kantin
        </Text>
<View style={styles.card}>
  <Text style={styles.cardTitle}>
    🗺️ Lokasi Kantin
  </Text>

  <Text style={styles.info}>
    📍 Sekolah Tarsisius Vireta
  </Text>

  <Text style={styles.info}>
    Jl. Danau Singkarak Raya
  </Text>

  <Text style={styles.info}>
    Vila Regensi II Blok AE 8-9
  </Text>

  <TouchableOpacity
    style={styles.button}
    onPress={bukaMaps}
  >
    <Text style={styles.buttonText}>
      📍 Buka Google Maps
    </Text>
  </TouchableOpacity>
</View>

        <Text style={styles.cardText}>
          Nama : Kantin Lestari
        </Text>

        <Text style={styles.cardText}>
          Lokasi : Sekolah Tarsisius Vireta
        </Text>

        <Text style={styles.cardText}>
          WhatsApp : 088801394992
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          🕒 Jam Operasional
        </Text>

        <Text style={styles.cardText}>
          Senin - Jumat
        </Text>

        <Text style={styles.cardText}>
          07.00 - 15.00 WIB
        </Text>
      </View>
<View style={styles.infoCard}>
  <Text style={styles.cardTitle}>
    🆕 Produk Dari Database
  </Text>

{filteredProduk.map((item) => (
<View
key={item.id}
style={styles.menuCard}

>


<Text style={styles.menuNama}>



  {item.nama}
</Text>

<Text style={styles.menuHarga}>
  Rp {item.harga}
</Text>

<Text style={styles.cardText}>
  {item.kategori}
</Text>

<TouchableOpacity
  style={styles.pesanButton}
  onPress={() =>
    router.push({
      pathname: '/detail-menu',
      params: {
        nama: item.nama,
        harga: item.harga,
      },
    })
  }
>
  <Text style={styles.pesanText}>
    Pesan
  </Text>
</TouchableOpacity>


  </View>
))}


</View>
<TouchableOpacity
  style={styles.pesanButton}
  onPress={() => router.push('/keranjang')}
>
  <Text style={styles.pesanText}>
    🛒 Keranjang Saya
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.pesanButton}
  onPress={() => router.push('/riwayat')}
>
  <Text style={styles.pesanText}>
    📋 Riwayat Pesanan
  </Text>
</TouchableOpacity>
<TouchableOpacity
  style={styles.logoutButton}
  onPress={() => router.replace('/login')}
>
  <Text style={styles.logoutText}>
    🚪 Logout
  </Text>
</TouchableOpacity>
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
  info: {
    fontSize: 16,
    marginBottom: 5,
  },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },

  header: {
    backgroundColor: '#C62828',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  logo: {
    fontSize: 50,
  },

  judul: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subjudul: {
    color: '#FFFFFF',
    marginTop: 5,
  },

  promoCard: {
    backgroundColor: '#D32F2F',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },

  promoJudul: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  promoIsi: {
    color: '#FFFFFF',
    marginTop: 5,
    fontSize: 16,
  },

  promoHarga: {
    color: '#FFD700',
    marginTop: 10,
    fontSize: 24,
    fontWeight: 'bold',
  },

  statistik: {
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
    marginBottom: 10,
  },

  cardText: {
    fontSize: 16,
    marginBottom: 5,
  },

  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C62828',
    marginHorizontal: 15,
    marginBottom: 10,
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 15,
    borderRadius: 15,
    elevation: 3,
  },

  menuNama: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  menuHarga: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },

  pesanButton: {
    backgroundColor: '#D32F2F',
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },

  pesanText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  button: {
  backgroundColor: '#1976D2',
  padding: 12,
  borderRadius: 10,
  marginTop: 10,
},

buttonText: {
  color: '#fff',
  textAlign: 'center',
  fontWeight: 'bold',
},

  infoCard: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  badgeContainer: {
  alignItems: 'flex-end',
},

badge: {
  backgroundColor: '#FFE082',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 'bold',
},

rating: {
  marginTop: 5,
  color: '#FF9800',
  fontWeight: 'bold',
},
menuImage: {
  width: '100%',
  height: 180,
  borderRadius: 12,
  marginBottom: 10,
  resizeMode: 'cover',
},

logoutButton: {
  backgroundColor: '#D32F2F',
  marginHorizontal: 15,
  marginTop: 15,
  marginBottom: 20,
  padding: 15,
  borderRadius: 12,
},

logoutText: {
  color: '#FFFFFF',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: 16,
},

  footer: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#666',
  },
});