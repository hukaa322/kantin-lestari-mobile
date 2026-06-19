import { View, Text, StyleSheet } from 'react-native';

export default function Riwayat() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        📋 Riwayat Pesanan
      </Text>

      <View style={styles.card}>
        <Text>Nasi Goreng + Es Teh</Text>
        <Text>Rp 20.000</Text>
      </View>

      <View style={styles.card}>
        <Text>Mie Tektek + Es Jeruk</Text>
        <Text>Rp 21.000</Text>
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
    padding:15,
    borderRadius:10,
    marginBottom:10,
  },
});