import { Stack, useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { useAppStore } from '@/lib/store';

export default function EventsLayout() {
    const router = useRouter();
    const { shouldResetEventsStack, clearResetEventsStack } = useAppStore();

    useFocusEffect(
        useCallback(() => {
            if (shouldResetEventsStack) {
                clearResetEventsStack();
                // Ensure the stack shows the index screen next time it's focused
                router.replace('/events');
            }
        }, [shouldResetEventsStack, clearResetEventsStack, router])
    );

    return (
        <Stack screenOptions={{
            headerShown: true,
            headerTransparent: false,
            headerTitleAlign: 'left',
        }}>
            <Stack.Screen name="index" options={{ title: 'Events', headerBackVisible: false }} />
            <Stack.Screen name="[id]" options={{ title: 'Event Details' }} />
            <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
            <Stack.Screen name="success" options={{ title: 'Success', headerBackVisible: false, gestureEnabled: false, headerLeft: () => null }} />
        </Stack>
    );
}


