import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // 25 Data Halaman / Kategori Kuliner Nusantara untuk memenuhi syarat tugas
  const infoKuliner = [
    { id: 1, nama: "Ayam Goreng & Bakar", icon: "restaurant", resto: "12 Restoran Terdekat" },
    { id: 2, nama: "Mie & Bakso", icon: "nutrition", resto: "18 Warung Aktif" },
    { id: 3, nama: "Nasi Goreng & Padi", icon: "leaf", resto: "15 Penjual" },
    { id: 4, nama: "Camilan & Jajanan", icon: "ice-cream", resto: "22 Stand" },
    { id: 5, nama: "Kopi & Susu Kekinian", icon: "cafe", resto: "30 Coffee Shop" },
    { id: 6, nama: "Aneka Juice & Buah", icon: "wine", resto: "9 Outlet" },
    { id: 7, nama: "Seafood & Ikan Bakar", icon: "fish", resto: "11 Rumah Makan" },
    { id: 8, nama: "Martabak Manis & Telur", icon: "pizza", resto: "14 Cabang" },
    { id: 9, nama: "Sate Ayam & Kambing", icon: "flame", resto: "10 Warung" },
    { id: 10, nama: "Gado-Gado & Ketoprak", icon: "basket", resto: "8 Penjual" },
    { id: 11, nama: "Roti & Kue Basah", icon: "fast-food", resto: "16 Bakery" },
    { id: 12, nama: "Soto Ayam & Daging", icon: "beer", resto: "12 Depot" },
    { id: 13, nama: "Fast Food & Burger", icon: "trophy", resto: "7 Gerai" },
    { id: 14, nama: "Kuliner Sehat & Diet", icon: "heart", resto: "5 Catering" },
    { id: 15, nama: "Bebek Goreng Crispy", icon: " medalist", resto: "9 Resto" },
    { id: 16, nama: "Warmindo & Indomie", icon: "bookmark", resto: "25 Kedai" },
    { id: 17, nama: "Pempek & Siomay", icon: "ribbon", resto: "13 Tempat" },
    { id: 18, nama: "Bubur Ayam Cirebon", icon: "sunny", resto: "6 Lapak" },
    { id: 19, nama: "Masakan Padang Murah", icon: "star", resto: "20 Rumah Makan" },
    { id: 20, nama: "Gudeg & Kuliner Jawa", icon: "moon", resto: "4 Warung" },
    { id: 21, nama: "Korean Food & Toppoki", icon: "sparkles", resto: "11 Tenant" },
    { id: 22, nama: "Japanese Sushi & Ramen", icon: "flash", resto: "8 Resto" },
    { id: 23, nama: "Steak & Grill", icon: "bonfire", resto: "6 Bistro" },
    { id: 24, nama: "Es Teler & Dawet", icon: "water", resto: "15 Booth" },
    { id: 25, nama: "Donat & Pastry", icon: "disc", resto: "10 Toko" }
  ];

  // Fungsi filter pencarian kategori
  const filteredKuliner = infoKuliner.filter(item =>
    item.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchHeader}>
        <Text style={styles.headerTitle}>Jelajahi Rasa</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94A3B8" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.inputSearch}
            placeholder="Cari dari 25 kategori makanan..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Grid Menu List */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.sectionTitle}>Semua Kategori Menu ({filteredKuliner.length})</Text>
        
        <View style={styles.gridContainer}>
          {filteredKuliner.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.gridCard}
              onPress={() => alert(`Membuka Halaman Detail Kategori: ${item.nama}`)}
            >
              <View style={styles.iconCircle}>
                <Ionicons name={item.icon as any} size={24} color="#EA580C" />
              </View>
              <Text style={styles.cardName} numberOfLines={1}>{item.nama}</Text>
              <Text style={styles.cardResto}>{item.resto}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  searchHeader: { backgroundColor: '#FFFFFF', padding: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#0F172A', marginBottom: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 8, paddingHorizontal: 12, height: 40 },
  inputSearch: { flex: 1, fontSize: 14, color: '#334155' },
  scrollContainer: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#334155', marginBottom: 15 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridCard: { backgroundColor: '#FFFFFF', width: '48%', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 15, elevation: 2 },
  iconCircle: { backgroundColor: '#FFEDD5', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  cardName: { fontSize: 14, fontWeight: 'bold', color: '#1E293B', textAlign: 'center' },
  cardResto: { fontSize: 12, color: '#64748B', marginTop: 4 }
});