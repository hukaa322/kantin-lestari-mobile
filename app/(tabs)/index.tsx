import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* 1. Mengubah Judul Utama */}
      <Text style={styles.title}>Tugas Praktikum Mobile Programming</Text>
      
      {/* 2. Menambahkan Identitas Diri */}
      <View style={styles.identityContainer}>
        <Text style={styles.text}>Nama: [siti huriyatul kamilah]</Text>
        <Text style={styles.text}>NIM: [23050451]</Text>
        <Text style={styles.text}>Kelas: [prodi ilmu komputer C malam]</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  identityContainer: {
    alignItems: 'flex-start',
  },
  text: {
    fontSize: 16,
    marginTop: 5,
  },
});