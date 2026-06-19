import { router } from 'expo-router';

import React, { useEffect, useState } from 'react';
import {
View,
Text,
ScrollView,
TouchableOpacity,
Alert,
} from 'react-native';

import { supabase } from '../../lib/supabase';

export default function DataProduk() {
const [produk, setProduk] = useState<any[]>([]);

useEffect(() => {
loadData();
}, []);

const loadData = async () => {
const { data, error } = await supabase
.from('produk')
.select('*')
.order('id', { ascending: false });


if (!error) {
  setProduk(data || []);
}


};

const hapusProduk = async (id: number) => {
const { error } = await supabase
.from('produk')
.delete()
.eq('id', id);

if (error) {
  Alert.alert('Error', error.message);
  return;
}

Alert.alert(
  'Berhasil',
  'Produk berhasil dihapus'
);

loadData();


};

return (
<ScrollView style={{ padding: 15 }}>
<Text
style={{
fontSize: 24,
fontWeight: 'bold',
marginBottom: 20,
}}
>
Data Produk </Text>


  {produk.map((item) => (
    <View
      key={item.id}
      style={{
        backgroundColor: '#fff',
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
      }}
    >
      <Text>{item.nama}</Text>
      <Text>Rp {item.harga}</Text>
      <Text>{item.kategori}</Text>

<TouchableOpacity
style={{
backgroundColor: '#1976D2',
padding: 10,
marginTop: 10,
borderRadius: 8,
}}
onPress={() =>
router.push({
pathname: '/produk/edit-produk',
params: {
id: String(item.id),
nama: item.nama,
harga: item.harga,
kategori: item.kategori,
},
})
}

>

<Text
style={{
color: '#fff',
textAlign: 'center',
}}

>


Edit


  </Text>
</TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: 'red',
          padding: 10,
          marginTop: 10,
          borderRadius: 8,
        }}
        onPress={() =>
          hapusProduk(item.id)
        }
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
          }}
        >
          Hapus
        </Text>
      </TouchableOpacity>
    </View>
  ))}
</ScrollView>


);
}
