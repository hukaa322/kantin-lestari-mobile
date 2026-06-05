import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  // Data dummy untuk restoran terpopuler
  const restoPopuler = [
    { id: 1, nama: "Mie Gacoan Tangerang", jarak: "1.2 km", rating: "4.8", menu: "Mie Pedas, Udang Keju" },
    { id: 2, nama: "Bakso Mas Slamet", jarak: "2.5 km", rating: "4.7", menu: "Bakso Urat, Mie Ayam" },
    { id: 3, nama: "Kopi Kenangan UMT", jarak: "0.5 km", rating: "4.9", menu: "Kopi Susu Gula Aren" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* --- HEADER APLIKASI --- */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.welcomeText}>Selamat Datang,</Text>
            <Text style={styles.userName}>hukka ✨</Text>
          </View>
          <TouchableOpacity style={styles.cartButton} onPress={() => alert('Keranjang belanja masih kosong!')}>
            <Ionicons name="cart-outline" size={24} color="#EA580C" />
            <View style={styles.cartBadge} />
          </TouchableOpacity>
        </View>

        {/* --- BANNER PROMO --- */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Diskon Kilat 50%!</Text>
            <Text style={styles.bannerDesc}>Khusus pengguna baru Food Express. Ambil vouchermu sekarang.</Text>
            <TouchableOpacity style={styles.bannerButton} onPress={() => alert('Voucher Berhasil Diklaim!')}>
              <Text style={styles.bannerButtonText}>Klaim Voucher</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerEmoji}>🍔</Text>
        </View>

        {/* --- KATEGORI CEPAT --- */}
        <Text style={styles.sectionTitle}>Pilih Kategori Keren</Text>
        <View style={styles.kategoriRow}>
          <TouchableOpacity style={styles.kategoriItem} onPress={() => alert('Membuka Kategori Makanan')}>
            <View style={[styles.kategoriIcon, { backgroundColor: '#FFEDD5' }]}>
              <Ionicons name="pizza" size={24} color="#EA580C" />
            </View>
            <Text style={styles.kategoriText}>Makanan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategoriItem} onPress={() => alert('Membuka Kategori Minuman')}>
            <View style={[styles.kategoriIcon, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="cafe" size={24} color="#0284C7" />
            </View>
            <Text style={styles.kategoriText}>Minuman</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategoriItem} onPress={() => alert('Membuka Kategori Camilan')}>
            <View style={[styles.kategoriIcon, { backgroundColor: '#DCFCE7' }]}>
              <Ionicons name="ice-cream" size={24} color="#16A34A" />
            </View>
            <Text style={styles.kategoriText}>Camilan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategoriItem} onPress={() => alert('Membuka Kategori Promo')}>
            <View style={[styles.kategoriIcon, { backgroundColor: '#FCE7F3' }]}>
              <Ionicons name="gift" size={24} color="#DB2777" />
            </View>
            <Text style={styles.kategoriText}>Promo</Text>
          </TouchableOpacity>
        </View>

        {/* --- RESTORAN TERPOPULER --- */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Restoran Terpopuler</Text>
          <Text style={styles.seeAllText}>Lihat Semua</Text>
        </View>

        {restoPopuler.map((resto) => (
          <TouchableOpacity key={resto.id} style={styles.restoCard} onPress={() => alert(`Membuka ${resto.nama}`)}>
            <View style={styles.restoLeft}>
              <View style={styles.restoLogoBg}>
                <Ionicons name="restaurant" size={20} color="#EA580C" />
              </View>
              <View style={styles.restoInfo}>
                <Text style={styles.restoName}>{resto.nama}</Text>
                <Text style={styles.restoMenu}>{resto.menu}</Text>
                <View style={styles.restoMeta}>
                  <Ionicons name="location-outline" size={12} color="#64748B" />
                  <Text style={styles.metaText}>{resto.jarak}</Text>
                  <Text style={styles.metaSeparator}>•</Text>
                  <Ionicons name="star" size={12} color="#F59E0B" />
                  <Text style={styles.metaText}>{resto.rating}</Text>
                </View>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContainer: { padding: 20 },
  
  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  welcomeText: { fontSize: 13, color: '#64748B' },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#0F172A' },
  cartButton: { backgroundColor: '#FFFFFF', padding: 10, borderRadius: 10, elevation: 2, position: 'relative' },
  cartBadge: { backgroundColor: '#EF4444', width: 8, height: 8, borderRadius: 4, position: 'absolute', top: 10, right: 10 },
  
  // Banner
  bannerCard: { backgroundColor: '#EA580C', borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25, elevation: 3 },
  bannerTextContainer: { flex: 1, paddingRight: 10 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  bannerDesc: { fontSize: 12, color: '#FFEDD5', marginTop: 4, lineHeight: 16 },
  bannerButton: { backgroundColor: '#FFFFFF', alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, marginTop: 12 },
  bannerButtonText: { color: '#EA580C', fontSize: 12, fontWeight: 'bold' },
  bannerEmoji: { fontSize: 50 },

  // Kategori
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1E293B', marginBottom: 15 },
  kategoriRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  kategoriItem: { alignItems: 'center', width: '22%' },
  kategoriIcon: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 6, elevation: 1 },
  kategoriText: { fontSize: 12, fontWeight: '500', color: '#475569' },

  // Restoran
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seeAllText: { fontSize: 12, color: '#EA580C', fontWeight: 'bold' },
  restoCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, elevation: 1 },
  restoLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  restoLogoBg: { backgroundColor: '#FFEDD5', width: 45, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  restoInfo: { flex: 1 },
  restoName: { fontSize: 14, fontWeight: 'bold', color: '#1E293B' },
  restoMenu: { fontSize: 12, color: '#64748B', marginTop: 2 },
  restoMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  metaText: { fontSize: 11, color: '#64748B', marginLeft: 4 },
  metaSeparator: { fontSize: 11, color: '#CBD5E1', marginHorizontal: 6 },
});