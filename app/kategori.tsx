import { View, Text, StyleSheet } from 'react-native';

export default function Kategori() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        📂 Kategori Menu
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          🍜 Makanan
        </Text>

        <Text>
          Nasi Goreng, Mie Tektek,
          Bihun Goreng, Indomie
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nama}>
          🥤 Minuman
        </Text>

        <Text>
          Es Teh, Es Jeruk,
          Kopi Panas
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
    textAlign:'center',
  },

  card:{
    backgroundColor:'#fff',
    padding:20,
    borderRadius:15,
    marginBottom:15,
    elevation:4,
  },

  nama:{
    fontSize:18,
    fontWeight:'bold',
    marginBottom:10,
  },
});