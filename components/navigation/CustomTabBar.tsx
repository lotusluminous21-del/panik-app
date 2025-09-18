import React, { useEffect } from 'react';
import { View, Pressable, Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Portal } from '@rn-primitives/portal';
import { Icon } from '@/components/ui/icon';
import { Lock } from 'lucide-react-native';

type TabBarItemProps = {
    index: number;
    isFocused: boolean;
    label: string;
    onPress: () => void;
    onLongPress: () => void;
    renderIcon?: (focused: boolean) => React.ReactNode;
    isLocked?: boolean;
};

const ACTIVE_COLOR = '#ffffff';
const INACTIVE_COLOR = '#3f3f3f';
const BAR_BG = '#0a0a0a';
const BAR_BORDER = '#1a1a1a';
const BRAND_RED = '#E01D24';
const DISABLED_COLOR = '#232323';
const LOCKED_ROUTES = new Set(['artists', 'tv', 'store']);

function TabBarItem({ index, isFocused, label, onPress, onLongPress, renderIcon, isLocked }: TabBarItemProps) {
    const focusProgress = useSharedValue(isFocused ? 1 : 0);

    useEffect(() => {
        focusProgress.value = withTiming(isFocused ? 1 : 0, { duration: 160 });
    }, [isFocused, focusProgress]);

    const iconAnimatedStyle = useAnimatedStyle(() => {
        const scale = 1 + focusProgress.value * 0.06; // subtle
        const translateY = -focusProgress.value * 2; // subtle lift
        const opacity = 0.3 + focusProgress.value * 0.7; // darker when unfocused
        return {
            transform: [{ translateY }, { scale }],
            opacity,
        };
    });

    const indicatorAnimatedStyle = useAnimatedStyle(() => {
        const opacity = 0.25 + focusProgress.value * 0.75;
        const width = 6 + focusProgress.value * 18; // 6 -> 24
        return {
            width,
            opacity,
        };
    });

    return (
        <Pressable
            key={`tab-${index}`}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={label}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8, opacity: isLocked ? 0.7 : 1 }}
            android_ripple={{ color: '#151515', borderless: true }}
        >
            <Animated.View style={[{ alignItems: 'center', justifyContent: 'center' }, iconAnimatedStyle]}
                importantForAccessibility="no"
                pointerEvents="none"
            >
                {renderIcon?.(isFocused)}
            </Animated.View>

            <Text
                style={{
                    marginTop: 0,
                    fontSize: 11,
                    color: isLocked ? DISABLED_COLOR : isFocused ? ACTIVE_COLOR : INACTIVE_COLOR,
                }}
                numberOfLines={1}
            >
                {label}
            </Text>

            <Animated.View
                style={[
                    {
                        height: 3,
                        backgroundColor: BRAND_RED,
                        borderRadius: 2,
                        marginTop: 6,
                    },
                    indicatorAnimatedStyle,
                ]}
            />
        </Pressable>
    );
}

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();
    const [showToast, setShowToast] = React.useState(false);
    const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const triggerToast = React.useCallback(() => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }
        setShowToast(true);
        toastTimerRef.current = setTimeout(() => setShowToast(false), 1600);
    }, []);

    React.useEffect(() => {
        return () => {
            if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        };
    }, []);

    return (
        <View
            style={{
                flexDirection: 'row',
                backgroundColor: BAR_BG,
                borderTopColor: BAR_BORDER,
                borderTopWidth: 1,
                paddingBottom: Math.max(insets.bottom, 12) + 4,
            }}
        >
            {/* Themed toast overlay */}
            {showToast && (
                <Portal name="global-toast">
                    <View
                        style={{
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            bottom: (Platform.OS === 'ios' ? 64 : 56) + Math.max(insets.bottom, 12),
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999,
                        }}
                        pointerEvents="none"
                    >
                        <View
                            style={{
                                backgroundColor: '#0a0a0a',
                                borderColor: BRAND_RED,
                                borderWidth: 1,
                                borderRadius: 12,
                                paddingVertical: 10,
                                paddingHorizontal: 14,
                                flexDirection: 'row',
                                alignItems: 'center',
                                shadowColor: '#000',
                                shadowOpacity: 0.3,
                                shadowRadius: 8,
                                shadowOffset: { width: 0, height: 4 },
                                elevation: 6,
                            }}
                        >
                            <Icon as={Lock} className="text-primary" size={16} />
                            <Text style={{ color: '#ffffff', marginLeft: 8, fontSize: 13 }}>
                                Coming soon
                            </Text>
                        </View>
                    </View>
                </Portal>
            )}

            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const routeName = route.name as string;
                const isLocked = LOCKED_ROUTES.has(routeName);
                const label =
                    options.tabBarLabel !== undefined
                        ? (options.tabBarLabel as string)
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    if (isLocked) {
                        triggerToast();
                        return;
                    }
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                };

                const onLongPress = () => {
                    if (isLocked) {
                        triggerToast();
                        return;
                    }
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                const renderIcon = (focused: boolean) => {
                    if (options.tabBarIcon) {
                        const color = isLocked
                            ? DISABLED_COLOR
                            : focused
                                ? ACTIVE_COLOR
                                : INACTIVE_COLOR;
                        return options.tabBarIcon({ color, size: 26, focused });
                    }
                    return null;
                };

                return (
                    <TabBarItem
                        key={route.key}
                        index={index}
                        isFocused={isFocused}
                        label={String(label)}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        renderIcon={renderIcon}
                        isLocked={isLocked}
                    />
                );
            })}
        </View>
    );
}


