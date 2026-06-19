import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';

export default function Lokasi() {

  const bukaMaps = () => {
    Linking.openURL(
      'https://maps.google.com/?q=Sekolah+Tarsisius+Vireta+Pasar+Kemis+Tangerang'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>
        📍 Lokasi Kantin
      </Text>

      <View style={styles.card}>
        <Text style={styles.nama}>
          Sekolah Tarsisius Vireta
        </Text>

        <Text style={styles.alamat}>
          Jl. Danau Singkarak Raya,
          Villa Regensi II Blok AE 8-9,
          Pasar Kemis, Tangerang
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={bukaMaps}
        >
          <Text style={styles.buttonText}>
            🗺️ Buka Google Maps
          </Text>
        </TouchableOpacity>
      </View>
    </View>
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
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#C62828',
  },

  alamat: {
    fontSize: 16,
    lineHeight: 24,
  },

  button: {
    backgroundColor: '#4285F4',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});