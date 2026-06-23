import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { supabase } from '../lib/supabase';

export default function Riwayat() {
  const [pesanan, setPesanan] = useState<any[]>([]);

  useEffect(() => {
    loadRiwayat();
  }, []);

  const loadRiwayat = async () => {
    const { data, error } = await supabase
      .from('pesanan')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setPesanan(data || []);
  };

const hapusPesanan = async (id: number) => {
  const yakin = window.confirm(
    'Yakin ingin menghapus pesanan ini?'
  );

  if (!yakin) return;

  const { error } = await supabase
    .from('pesanan')
    .delete()
    .eq('id', id);

  console.log('ID:', id);
  console.log('ERROR:', error);

  if (error) {
    alert('Error: ' + error.message);
    return;
  }

  alert('Pesanan berhasil dihapus');

  loadRiwayat();
          };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.judul}>
        📋 Riwayat Pesanan
      </Text>

      {pesanan.map((item) => (
        <View
          key={item.id}
          style={styles.card}
        >
          <Text style={styles.nama}>
            {item.nama_produk}
          </Text>

          <Text>
            Jumlah : {item.jumlah}
          </Text>

          <Text>
            Level Pedas : {item.level_pedas}
          </Text>

          <Text>
            Total : Rp {item.total.toLocaleString('id-ID')}
          </Text>

          <TouchableOpacity
            style={styles.hapusButton}
            onPress={() => hapusPesanan(item.id)}
          >
            <Text style={styles.hapusText}>
              🗑️ Hapus
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
    padding: 15,
  },

  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  nama: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  hapusButton: {
    backgroundColor: '#D32F2F',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },

  hapusText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});