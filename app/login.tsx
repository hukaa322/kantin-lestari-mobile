import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { router } from 'expo-router';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (username === 'admin' && password === '123') {
      router.replace('/(tabs)/dashboard');
    } else {
      Alert.alert(
        'Login Gagal',
        'Username atau Password salah'
      );
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        🍽️
      </Text>

      <Text style={styles.judul}>
        Kantin Lestari
      </Text>

      <Text style={styles.subjudul}>
        Login Sistem Kantin
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.loginButton}
        onPress={login}
      >
        <Text style={styles.buttonText}>
          🔐 Login Admin
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.pelangganButton}
        onPress={() =>
          router.replace('/(tabs)/dashboard')
        }
      >
        <Text style={styles.buttonText}>
          🛒 Masuk Sebagai Pelanggan
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 80,
    textAlign: 'center',
  },

  judul: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#C62828',
    marginTop: 10,
  },

  subjudul: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDD',
  },

  loginButton: {
    backgroundColor: '#C62828',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  pelangganButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});