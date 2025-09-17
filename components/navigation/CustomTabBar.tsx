import React, { useEffect } from 'react';
import { View, Pressable, Text } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type TabBarItemProps = {
    index: number;
    isFocused: boolean;
    label: string;
    onPress: () => void;
    onLongPress: () => void;
    renderIcon?: (focused: boolean) => React.ReactNode;
};

const ACTIVE_COLOR = '#ffffff';
const INACTIVE_COLOR = '#3f3f3f';
const BAR_BG = '#0a0a0a';
const BAR_BORDER = '#1a1a1a';
const BRAND_RED = '#E01D24';

function TabBarItem({ index, isFocused, label, onPress, onLongPress, renderIcon }: TabBarItemProps) {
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
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 }}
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
                    color: isFocused ? ACTIVE_COLOR : INACTIVE_COLOR,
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
    return (
        <View
            style={{
                flexDirection: 'row',
                backgroundColor: BAR_BG,
                borderTopColor: BAR_BORDER,
                borderTopWidth: 1,
                paddingBottom: 16,
            }}
        >
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? (options.tabBarLabel as string)
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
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
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                const renderIcon = (focused: boolean) => {
                    if (options.tabBarIcon) {
                        // Reuse provided icon renderer to keep icons centralized in screen options
                        return options.tabBarIcon({ color: focused ? ACTIVE_COLOR : INACTIVE_COLOR, size: 26, focused });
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
                    />
                );
            })}
        </View>
    );
}


