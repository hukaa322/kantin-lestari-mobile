import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="produk/form-produk"
        options={{ title: 'Form Produk' }}
      />

      <Stack.Screen
        name="produk/data-produk"
        options={{ title: 'Data Produk' }}
      />

      <Stack.Screen
        name="login"
        options={{ title: 'Login' }}
      />
    </Stack>
  );
}