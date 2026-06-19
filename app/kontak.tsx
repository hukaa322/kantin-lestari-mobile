import { View, Text, StyleSheet } from 'react-native';

export default function Kontak() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>📞 Kontak Kantin</Text>

      <View style={styles.card}>
        <Text>Nama : Kantin Lestari</Text>
        <Text>WhatsApp : 088801394992</Text>
        <Text>Email : kantinlestari@gmail.com</Text>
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