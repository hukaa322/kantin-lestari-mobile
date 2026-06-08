import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from './context';
import LoginScreen from './(tabs)/login';

function RootLayoutNav() {
  const { isLoggedIn } = useAuth();

  // Jika BELUM login, paksa aplikasi hanya menampilkan halaman Login
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  // Jika SUDAH login, barulah semua menu tab bawah terbuka
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}