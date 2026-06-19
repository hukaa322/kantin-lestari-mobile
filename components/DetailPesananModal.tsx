import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, TextInput, StyleSheet, Alert, Linking, ScrollView } from 'react-native';

export default function DetailPesananModal({ visible, onClose, menuName, price }) {
  const [levelPedas, setLevelPedas] = useState(0);
  const [topping, setTopping] = useState("");
  const [jumlah, setJumlah] = useState(1);
  const [keranjang, setKeranjang] = useState([]);

  const tambahKeKeranjang = () => {
    const newItem = { id: Date.now(), menuName, levelPedas, topping, jumlah, total: price * jumlah };
    setKeranjang([...keranjang, newItem]);
    Alert.alert("Sukses", "Ditambahkan ke keranjang!");
  };

  const kirimWhatsApp = () => {
    let msg = `Pesanan dari Kantin:\n`;
    keranjang.forEach((item, i) => {
      msg += `${i+1}. ${item.menuName} (Lvl ${item.levelPedas}, Toping: ${item.topping}) x${item.jumlah}\n`;
    });
    Linking.openURL(`https://wa.me/6288801394992?text=${encodeURIComponent(msg)}`);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <ScrollView style={styles.modalContent}>
          <Text style={styles.title}>{menuName}</Text>
          <Text style={styles.price}>Rp {price}</Text>

          {/* Level Pedas */}
          <Text style={styles.label}>Pilih Level Pedas:</Text>
          <View style={styles.row}>
            {[0, 1, 2, 3, 4, 5].map(l => (
              <TouchableOpacity key={l} onPress={() => setLevelPedas(l)} style={[styles.btn, levelPedas === l && styles.activeBtn]}>
                <Text style={levelPedas === l && {color: '#fff'}}>{l}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Input Topping */}
          <Text style={styles.label}>Topping (Contoh: Telur, Keju):</Text>
          <TextInput style={styles.input} placeholder="Masukkan topping..." onChangeText={setTopping} value={topping} />

          {/* Tombol Aksi */}
          <TouchableOpacity style={styles.addBtn} onPress={tambahKeKeranjang}>
            <Text style={{color: '#fff'}}>Tambah ke Keranjang ({keranjang.length})</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.waBtn, {backgroundColor: '#25D366'}]} onPress={kirimWhatsApp}>
            <Text style={{color: '#fff', fontWeight: 'bold'}}>Pesan via WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} style={{marginTop: 10, alignItems: 'center'}}>
            <Text style={{color: 'red'}}>Batal</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', padding: 20, borderRadius: 20 },
  title: { fontSize: 20, fontWeight: 'bold' },
  price: { fontSize: 16, color: 'red', marginBottom: 15 },
  label: { fontWeight: 'bold', marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  btn: { padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5 },
  activeBtn: { backgroundColor: '#DC2626' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginTop: 5 },
  addBtn: { backgroundColor: '#10B981', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  waBtn: { padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 }
});