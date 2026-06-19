import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

export default function DetailMenu() {
  const { nama, harga } = useLocalSearchParams();

  const [levelPedas, setLevelPedas] = useState('Level 1');
  const [request, setRequest] = useState('');

  const tambahKeranjang = () => {
    router.push({
      pathname: '/keranjang',
      params: {
        nama,
        harga,
        levelPedas,
        request,
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        🍜 Detail Menu
      </Text>

      <View style={styles.card}>
        <Text style={styles.namaMenu}>
          {nama}
        </Text>

        <Text style={styles.harga}>
          {harga}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          🌶️ Level Pedas
        </Text>

        {[
          'Tidak Pedas',
          'Level 1',
          'Level 2',
          'Level 3',
          'Level 4',
          'Level 5',
        ].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.option,
              levelPedas === item && styles.optionAktif,
            ]}
            onPress={() => setLevelPedas(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.pilihan}>
          Pilihan: {levelPedas}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          📝 Request Tambahan
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Contoh: tambah telur, tanpa cabai..."
          value={request}
          onChangeText={setRequest}
          multiline
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={tambahKeranjang}
      >
        <Text style={styles.buttonText}>
          🛒 Tambah ke Keranjang
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  namaMenu: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  harga: {
    color: 'green',
    fontSize: 20,
    marginTop: 5,
  },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 10,
  },

  option: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  optionAktif: {
    backgroundColor: '#FFD54F',
  },

  pilihan: {
    marginTop: 10,
    fontWeight: 'bold',
    color: '#D32F2F',
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 10,
    minHeight: 80,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#D32F2F',
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});