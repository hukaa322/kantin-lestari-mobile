import { View, Text, StyleSheet } from 'react-native';

export default function Promo() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        🎉 Promo Hari Ini
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          Paket Hemat
        </Text>

        <Text>
          Nasi Goreng + Es Teh
        </Text>

        <Text style={styles.harga}>
          Rp 18.000
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          Paket Kenyang
        </Text>

        <Text>
          Mie Tektek + Es Jeruk
        </Text>

        <Text style={styles.harga}>
          Rp 19.000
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
    textAlign:'center',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#fff',
    padding:20,
    borderRadius:15,
    marginBottom:15,
  },

  nama:{
    fontSize:18,
    fontWeight:'bold',
  },

  harga:{
    marginTop:10,
    color:'green',
    fontWeight:'bold',
  },
});