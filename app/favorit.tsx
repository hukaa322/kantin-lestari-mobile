import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function Favorit() {
  const favorit = [
    {
      nama: '🍜 Nasi Goreng',
      harga: 'Rp 15.000',
    },
    {
      nama: '🍜 Mie Tektek',
      harga: 'Rp 15.000',
    },
    {
      nama: '🥤 Es Teh',
      harga: 'Rp 5.000',
    },
  ];

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.judul}>
        ❤️ Menu Favorit
      </Text>

      {favorit.map((item, index) => (
        <View
          key={index}
          style={styles.card}
        >
          <Text style={styles.nama}>
            {item.nama}
          </Text>

          <Text style={styles.harga}>
            {item.harga}
          </Text>
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#FFF5F5',
    padding:15,
  },

  judul:{
    fontSize:28,
    fontWeight:'bold',
    color:'#C62828',
    marginBottom:20,
  },

  card:{
    backgroundColor:'#FFFFFF',
    padding:15,
    borderRadius:15,
    marginBottom:12,
    elevation:3,
  },

  nama:{
    fontSize:18,
    fontWeight:'bold',
  },

  harga:{
    color:'green',
    marginTop:5,
  },
});