import { View, Text, StyleSheet } from 'react-native';

export default function Supplier() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚚 Supplier</Text>

      <View style={styles.card}>
        <Text>PT Pangan Sejahtera</Text>
        <Text>Supplier Bahan Makanan</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:15,backgroundColor:'#FFF5F5'},
  title:{fontSize:24,fontWeight:'bold',color:'#C62828',marginBottom:15},
  card:{backgroundColor:'#fff',padding:20,borderRadius:15}
});