import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function EditProfil() {
  const [nama, setNama] = useState('Rini Lestari');
  const [telepon, setTelepon] = useState('081284156863');
  const [alamat, setAlamat] = useState('Tangerang');
  const [usaha, setUsaha] = useState('Kantin Lestari');

  const simpanProfil = () => {
    Alert.alert(
      'Berhasil',
      'Profil berhasil diperbarui'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.judul}>
        ✏️ Edit Profil
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Nama Pemilik
        </Text>

        <TextInput
          style={styles.input}
          value={nama}
          onChangeText={setNama}
        />

        <Text style={styles.label}>
          Nomor Telepon
        </Text>

        <TextInput
          style={styles.input}
          value={telepon}
          onChangeText={setTelepon}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>
          Alamat
        </Text>

        <TextInput
          style={styles.input}
          value={alamat}
          onChangeText={setAlamat}
        />

        <Text style={styles.label}>
          Nama Usaha
        </Text>

        <TextInput
          style={styles.input}
          value={usaha}
          onChangeText={setUsaha}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={simpanProfil}
      >
        <Text style={styles.buttonText}>
          💾 Simpan Perubahan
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

  judul: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#C62828',
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#FFF',
  },

  button: {
    backgroundColor: '#D32F2F',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});