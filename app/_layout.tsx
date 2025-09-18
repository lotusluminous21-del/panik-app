import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { Appearance, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GasMaskIcon, MicrophoneIcon, EventIcon, TVIcon, StoreIcon } from '@/components/icons';
import { CustomTabBar } from '@/components/navigation/CustomTabBar';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  // Force dark mode for Nativewind and React Navigation
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { colorScheme, setColorScheme } = useColorScheme();
  setColorScheme('dark');

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: '#000000' }}>
        <ThemeProvider value={NAV_THEME['dark']}>
          <StatusBar style={'light'} backgroundColor="#000000" translucent={false} />
          <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#000000' }}>
            <Tabs
              tabBar={(props) => <CustomTabBar {...props} />}
              screenOptions={{
                tabBarActiveTintColor: '#ffffff',
                tabBarInactiveTintColor: '#666666',
                tabBarStyle: {
                  backgroundColor: '#0a0a0a',
                  borderTopColor: '#1a1a1a',
                },
                headerStyle: {
                  backgroundColor: '#0a0a0a',
                },
                headerTintColor: '#ffffff',
                headerShown: true,
                headerTransparent: false,
              }}
            >
              <Tabs.Screen
                name="index"
                options={{
                  title: 'Home',
                  tabBarIcon: ({ color, size, focused }) => (
                    <GasMaskIcon color={color} size={size} focused={focused} />
                  ),
                  headerTitle: 'Panik Records',
                }}
              />
              <Tabs.Screen
                name="artists"
                options={{
                  title: 'Artists',
                  tabBarIcon: ({ color, size, focused }) => (
                    <MicrophoneIcon color={color} size={size} focused={focused} />
                  ),
                  headerTitle: 'Artists',
                }}
              />
              <Tabs.Screen
                name="events"
                options={{
                  title: 'Events',
                  tabBarIcon: ({ color, size, focused }) => (
                    <EventIcon color={color} size={size} focused={focused} />
                  ),
                  headerShown: false,
                }}
              />
              <Tabs.Screen
                name="tv"
                options={{
                  title: 'Panik TV',
                  tabBarIcon: ({ color, size, focused }) => (
                    <TVIcon color={color} size={size} focused={focused} />
                  ),
                  headerTitle: 'Panik TV',
                }}
              />
              <Tabs.Screen
                name="store"
                options={{
                  title: 'Store',
                  tabBarIcon: ({ color, size, focused }) => (
                    <StoreIcon color={color} size={size} focused={focused} />
                  ),
                  headerTitle: 'Store',
                }}
              />
            </Tabs>
            <PortalHost />
          </SafeAreaView>
        </ThemeProvider>
      </View>
    </SafeAreaProvider>
  );
}
