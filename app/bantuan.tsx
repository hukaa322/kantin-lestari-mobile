import { View, Text, StyleSheet } from 'react-native';

export default function Bantuan() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>❓ Bantuan</Text>

      <View style={styles.card}>
        <Text>1. Pilih menu makanan.</Text>
        <Text>2. Klik tombol Pesan.</Text>
        <Text>3. Masuk ke Keranjang.</Text>
        <Text>4. Checkout melalui WhatsApp.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:15,backgroundColor:'#FFF5F5'},
  title:{fontSize:24,fontWeight:'bold',color:'#C62828',marginBottom:15},
  card:{backgroundColor:'#fff',padding:20,borderRadius:15}
});