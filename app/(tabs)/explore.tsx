import { StyleSheet, Image, View, Text, ScrollView } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Fitur & Laporan</Text>

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1149/1149168.png' }}
        style={styles.exploreImage}
      />

      <View style={styles.menuContainer}>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>📊 Riwayat Tingkat Kantuk</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>🔊 Pengaturan Alarm Audio</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>📍 Lokasi Rest Area Terdekat</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>📞 Kontak Darurat</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 40,
    marginBottom: 20,
  },
  exploreImage: {
    width: '100%',
    height: 180,
    borderRadius: 20,
    marginBottom: 25,
  },
  menuContainer: {
    width: '100%',
  },
  menuItem: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    borderLeftWidth: 5,
    borderLeftColor: '#38bdf8',
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
});