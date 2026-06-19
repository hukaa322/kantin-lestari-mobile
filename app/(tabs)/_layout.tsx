import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Menu',
        }}
      />

<Tabs.Screen
  name="index"
  options={{
    title: 'Profil',
  }}
/>
    </Tabs>
  );
}