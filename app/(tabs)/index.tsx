import { StyleSheet, Image, View, Text, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Nama aplikasi & Slogan [cite: 26, 27] */}
      <Text style={styles.title}>SafeDrive AI</Text>
      <Text style={styles.subtitle}>"Stay Awake, Stay Safe"</Text>

      {/* 1 gambar pada halaman Home [cite: 23] */}
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2085/2085258.png' }}
        style={styles.mainImage}
      />

      {/* Deskripsi singkat tema aplikasi [cite: 28] */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Status Pemantauan:</Text>
        <Text style={styles.statusActive}>● SISTEM AKTIF</Text>
        <Text style={styles.description}>
          Menggunakan teknologi Eye Aspect Ratio (EAR) untuk mendeteksi tanda kelelahan secara real-time demi keamanan berkendara.
        </Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Mulai Perjalanan</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styling sederhana: warna, ukuran teks, margin, padding [cite: 31, 32, 33, 34, 35]
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38bdf8',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 30,
  },
  mainImage: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  statusCard: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
  },
  statusTitle: {
    color: '#fff',
    fontSize: 18,
  },
  statusActive: {
    color: '#22c55e',
    fontWeight: 'bold',
    fontSize: 20,
    marginVertical: 10,
  },
  description: {
    color: '#cbd5e1',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#38bdf8',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 40,
  },
  buttonText: {
    color: '#0f172a',
    fontWeight: 'bold',
    fontSize: 18,
  },
});