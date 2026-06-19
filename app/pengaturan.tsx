import { View, Text, StyleSheet } from 'react-native';

export default function Pengaturan() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        ⚙️ Pengaturan
      </Text>

      <View style={styles.card}>
        <Text>Mode Terang</Text>
      </View>

      <View style={styles.card}>
        <Text>Bahasa Indonesia</Text>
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
    marginBottom:10,
  }
});