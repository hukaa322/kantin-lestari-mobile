import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert("Silakan masukkan email dan password Anda!");
      return;
    }
    
    // Simulasi Login Sukses
    alert(`Selamat Datang Kembali! Login sukses dengan email: ${email}`);
    setEmail('');
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Logo / Icon Header */}
        <View style={styles.headerArea}>
          <View style={styles.logoCircle}>
            <Ionicons name="lock-closed" size={35} color="#EA580C" />
          </View>
          <Text style={styles.title}>Mulai Jelajahi Kuliner</Text>
          <Text style={styles.subtitle}>Masuk ke akun Food Express kamu untuk menikmati diskon melimpah</Text>
        </View>

        {/* Form Login */}
        <View style={styles.cardForm}>
          <Text style={styles.label}>Alamat Email</Text>
          <View style={styles.inputGroup}>
            <Ionicons name="mail-outline" size={18} color="#94A3B8" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Masukkan email Anda" 
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputGroup}>
            <Ionicons name="lock-closed-outline" size={18} color="#94A3B8" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Masukkan password Anda" 
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* Tombol Login */}
          <TouchableOpacity style={styles.buttonLogin} onPress={handleLogin}>
            <Text style={styles.buttonText}>Masuk Sekarang</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Hiasan */}
        <Text style={styles.footerText}>Belum punya akun? <Text style={styles.registerLink}>Daftar Disini</Text></Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContainer: { padding: 20, justifyContent: 'center' },
  headerArea: { alignItems: 'center', marginTop: 40, marginBottom: 30 },
  logoCircle: { backgroundColor: '#FFEDD5', width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6, paddingHorizontal: 20, lineHeight: 18 },
  cardForm: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, elevation: 3, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6, marginTop: 10 },
  inputGroup: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, backgroundColor: '#F8FAFC', paddingHorizontal: 12, height: 45 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, color: '#334155' },
  buttonLogin: { backgroundColor: '#EA580C', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 25 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  footerText: { textAlign: 'center', color: '#64748B', fontSize: 13, marginTop: 10 },
  registerLink: { color: '#EA580C', fontWeight: 'bold' }
});