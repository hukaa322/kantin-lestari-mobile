import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView,
  Switch
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// Menambahkan import useAuth agar tidak error 'Can't find variable'
import { useAuth } from '../context'; 

export default function LoginScreen() {
  const { login } = useAuth(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State untuk fitur Pengaturan (Toggle Switch)
  const [isNotifOn, setIsNotifOn] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Silakan masukkan email dan password Anda!");
      return;
    }
    alert(`Selamat Datang Kembali! Login sukses.`);
    login(); // Memicu global state agar gerbang aplikasi terbuka
    setEmail('');
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* === SECTION 1: HALAMAN LOGIN === */}
        <View style={styles.headerArea}>
          <View style={styles.logoCircle}>
            <Ionicons name="fast-food" size={35} color="#EA580C" />
          </View>
          <Text style={styles.title}>Food Express Account</Text>
          <Text style={styles.subtitle}>Masuk untuk menikmati diskon melimpah setiap hari</Text>
        </View>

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

          <TouchableOpacity style={styles.buttonLogin} onPress={handleLogin}>
            <Text style={styles.buttonText}>Masuk Sekarang</Text>
          </TouchableOpacity>
        </View>

        {/* === SECTION 2: PENGATURAN APLIKASI === */}
        <Text style={styles.sectionTitle}>Pengaturan Aplikasi</Text>
        <View style={styles.cardSetting}>
          
          {/* Opsi 1: Notifikasi */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={20} color="#475569" style={{ marginRight: 10 }} />
              <Text style={styles.settingText}>Notifikasi Promo</Text>
            </View>
            <Switch 
              value={isNotifOn} 
              onValueChange={(value) => setIsNotifOn(value)}
              trackColor={{ false: '#CBD5E1', true: '#FFEDD5' }}
              thumbColor={isNotifOn ? '#EA580C' : '#94A3B8'}
            />
          </View>

          <View style={styles.divider} />

          {/* Opsi 2: Mode Gelap (Simulasi) */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="moon-outline" size={20} color="#475569" style={{ marginRight: 10 }} />
              <Text style={styles.settingText}>Mode Gelap (Beta)</Text>
            </View>
            <Switch 
              value={isDarkMode} 
              onValueChange={(value) => {
                setIsDarkMode(value);
                alert(value ? "Mode gelap diaktifkan!" : "Mode terang diaktifkan!");
              }}
              trackColor={{ false: '#CBD5E1', true: '#FFEDD5' }}
              thumbColor={isDarkMode ? '#EA580C' : '#94A3B8'}
            />
          </View>

          <View style={styles.divider} />

          {/* Opsi 3: Lokasi */}
          <TouchableOpacity style={styles.settingItem} onPress={() => alert('Lokasi GPS disinkronisasi!')}>
            <View style={styles.settingLeft}>
              <Ionicons name="location-outline" size={20} color="#475569" style={{ marginRight: 10 }} />
              <Text style={styles.settingText}>Atur Lokasi Utama</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* === SECTION 3: TENTANG APLIKASI === */}
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
        <View style={styles.cardAbout}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Nama Aplikasi</Text>
            <Text style={styles.aboutValue}>Food Express Mobile</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Versi</Text>
            <Text style={styles.aboutValue}>v1.0.0 (Production)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Pengembang</Text>
            <Text style={styles.aboutValue}>SITI HURIYATUL KAMILAH ✨</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.aboutDesc}>
            Food Express adalah platform pemesanan makanan online modern yang dirancang untuk memenuhi tugas mandiri praktikum Pemrograman Mobile berbasis React Native dan Expo Framework.
          </Text>
        </View>

        <Text style={styles.footerText}>© 2026 Food Express Nusantara. All Rights Reserved.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContainer: { padding: 20 },
  headerArea: { alignItems: 'center', marginTop: 20, marginBottom: 20 },
  logoCircle: { backgroundColor: '#FFEDD5', width: 65, height: 65, borderRadius: 32.5, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#0F172A', textAlign: 'center' },
  subtitle: { fontSize: 12, color: '#64748B', textAlign: 'center', marginTop: 4, paddingHorizontal: 20, lineHeight: 16 },
  cardForm: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, elevation: 2, marginBottom: 25 },
  label: { fontSize: 13, fontWeight: '600', color: '#334155', marginBottom: 6, marginTop: 8 },
  inputGroup: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, backgroundColor: '#F8FAFC', paddingHorizontal: 12, height: 42 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 13, color: '#334155' },
  buttonLogin: { backgroundColor: '#EA580C', borderRadius: 8, padding: 12, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#1E293B', marginBottom: 10, marginTop: 5 },
  cardSetting: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 6, paddingHorizontal: 16, elevation: 2, marginBottom: 25 },
  settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingText: { fontSize: 13, fontWeight: '500', color: '#334155' },
  divider: { height: 1, backgroundColor: '#F1F5F9' },
  
  cardAbout: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, elevation: 2, marginBottom: 25 },
  aboutRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  aboutLabel: { fontSize: 13, color: '#64748B' },
  aboutValue: { fontSize: 13, fontWeight: '600', color: '#1E293B' },
  aboutDesc: { fontSize: 12, color: '#64748B', lineHeight: 18, marginTop: 12, textAlign: 'justify' },
  footerText: { textAlign: 'center', color: '#94A3B8', fontSize: 11, marginBottom: 20, marginTop: 10 }
});