import { View, Text, StyleSheet } from 'react-native';

export default function Tentang() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>ℹ️ Tentang Aplikasi</Text>

      <View style={styles.card}>
        <Text>
          Kantin Lestari merupakan aplikasi pemesanan makanan
          dan minuman sederhana berbasis React Native.
        </Text>

        <Text style={{ marginTop: 10 }}>
          Versi 1.0
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#FFF5F5',
    padding:15,
  },

  judul:{
    fontSize:24,
    fontWeight:'bold',
    color:'#C62828',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:20,
    borderRadius:15,
  }
});