import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, ScrollView, Image } from 'react-native';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useAppStore } from '@/lib/store';
import { Text } from '@/components/ui/text';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Calendar, Clock, MapPin, Ticket, Info } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { NativeOnlyAnimatedView } from '@/components/ui/native-only-animated-view';
import { FadeIn, FadeOut } from 'react-native-reanimated';

export default function EventDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { events, startTicketOrder } = useAppStore();
    const event = useMemo(() => events.find(e => e.id === id), [events, id]);
    const [quantities, setQuantities] = useState<Record<string, number>>({});
    const [hasScrolled, setHasScrolled] = useState(false);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'on_sale': return 'bg-green-500';
            case 'sold_out': return 'bg-destructive';
            case 'cancelled': return 'bg-muted';
            case 'coming_soon': return 'bg-amber-500';
            default: return 'bg-muted';
        }
    };

    const parsedDate = useMemo(() => {
        const dateStr = event?.date;
        if (!dateStr) return null;
        const d = new Date(dateStr);
        return isNaN(d.getTime()) ? null : d;
    }, [event?.date]);

    const totalRemaining = event ? event.ticketTypes.reduce((sum, t) => sum + t.available, 0) : 0;

    const selections = event
        ? event.ticketTypes
            .map(t => ({ ticketTypeId: t.id, quantity: Math.max(0, quantities[t.id] || 0) }))
            .filter(i => i.quantity > 0)
        : [];

    const totalSelected = selections.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = selections.reduce((sum, i) => {
        if (!event) return sum;
        const type = event.ticketTypes.find(t => t.id === i.ticketTypeId);
        return sum + (type ? type.price * i.quantity : 0);
    }, 0);

    const canBuy = !!event && event.status === 'on_sale' && totalRemaining > 0 && totalSelected > 0;
    const showSummary = hasScrolled || totalSelected > 0;

    const handleStartCheckout = () => {
        if (!canBuy) return;
        startTicketOrder({ eventId: event.id, items: selections });
        router.push('/events/checkout');
    };

    return (
        <View className="flex-1 bg-background">
            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: showSummary ? 120 : 16 }}
                onScroll={(e) => setHasScrolled(e.nativeEvent.contentOffset.y > 10)}
                scrollEventThrottle={16}
            >
                <View className="pb-8" style={{ maxWidth: 960, width: '100%', alignSelf: 'center' }}>
                    {!event ? (
                        <View className="flex-1 items-center justify-center bg-background py-24">
                            <Text className="text-muted-foreground">Event not found</Text>
                        </View>
                    ) : (
                        <>
                            <View className="w-full">
                                <AspectRatio ratio={1}>
                                    <Image source={{ uri: event.images[0] }} className="w-full h-full" resizeMode="cover" />
                                </AspectRatio>
                            </View>
                            <View className="p-6 gap-4">
                                <View className="flex-row items-start justify-between">
                                    <Text className="text-2xl font-bold text-foreground flex-1 mr-2">{event.title}</Text>
                                    {event.status === 'on_sale' ? (
                                        <Badge variant="outline" className="bg-transparent border-border text-muted-foreground">
                                            <Text>On Sale</Text>
                                        </Badge>
                                    ) : (
                                        <Badge className={`${getStatusColor(event.status)} text-white`}>
                                            <Text>{event.status.replace('_', ' ')}</Text>
                                        </Badge>
                                    )}
                                </View>

                                <View className="flex-row flex-wrap gap-4">
                                    <View className="flex-row items-center gap-2">
                                        <Icon as={MapPin} className="size-4 text-muted-foreground" />
                                        <Text className="text-muted-foreground">{event.venue}, {event.city}</Text>
                                    </View>
                                    <View className="flex-row items-center gap-2">
                                        <Icon as={Calendar} className="size-4 text-muted-foreground" />
                                        <Text className="text-muted-foreground">{event.schedule ? event.schedule : (parsedDate ? parsedDate.toLocaleDateString() : 'Date TBA')}</Text>
                                    </View>
                                    <View className="flex-row items-center gap-2">
                                        <Icon as={Clock} className="size-4 text-muted-foreground" />
                                        <Text className="text-muted-foreground">{parsedDate ? parsedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Time TBA'}</Text>
                                    </View>
                                </View>

                                <Text className="text-muted-foreground">{event.description}</Text>

                                {/* Tickets with per-type steppers */}
                                <Card>
                                    <CardContent className="p-4 gap-4">
                                        <View className="flex-row items-center justify-between">
                                            <View>
                                                <Text className="font-semibold text-card-foreground">Tickets</Text>
                                                <Text className="text-xs text-muted-foreground">{totalRemaining} remaining total</Text>
                                            </View>
                                            <Badge variant="outline">
                                                <Icon as={Ticket} className="size-4" />
                                                <Text className="ml-1">General Pool</Text>
                                            </Badge>
                                        </View>

                                        {event.ticketTypes.map((t) => {
                                            const current = quantities[t.id] || 0;
                                            const maxForType = Math.max(0, Math.min(10, t.available));
                                            const disableDecrement = current <= 0 || event.status !== 'on_sale';
                                            const disableIncrement = current >= maxForType || event.status !== 'on_sale';
                                            return (
                                                <View key={t.id} className={`flex-row items-center justify-between p-3 rounded-lg bg-muted/30`}>
                                                    <View className="flex-1">
                                                        <Text className="font-semibold text-card-foreground">{t.name}</Text>
                                                        <Text className="text-xs text-muted-foreground">€{t.price} · {t.available} left</Text>
                                                    </View>
                                                    <View className="flex-row items-center gap-2">
                                                        <Button size="sm" variant="outline" disabled={disableDecrement} onPress={() => setQuantities(q => ({ ...q, [t.id]: Math.max(0, (q[t.id] || 0) - 1) }))}>
                                                            <Text>-</Text>
                                                        </Button>
                                                        <Text className="w-6 text-center">{current}</Text>
                                                        <Button size="sm" variant="outline" disabled={disableIncrement} onPress={() => setQuantities(q => ({ ...q, [t.id]: Math.min(maxForType, (q[t.id] || 0) + 1) }))}>
                                                            <Text>+</Text>
                                                        </Button>
                                                    </View>
                                                </View>
                                            );
                                        })}

                                        {event.status !== 'on_sale' && (
                                            <View className="flex-row items-center gap-2">
                                                <Icon as={Info} className="size-4 text-muted-foreground" />
                                                <Text className="text-xs text-muted-foreground">Tickets are not currently available.</Text>
                                            </View>
                                        )}
                                    </CardContent>
                                </Card>
                            </View>
                        </>
                    )}
                </View>
            </ScrollView>

            {/* Sticky summary bar */}
            {showSummary && (
                <NativeOnlyAnimatedView
                    entering={FadeIn.duration(200)}
                    exiting={FadeOut.duration(200)}
                    className="absolute left-0 right-0 bottom-0 bg-card border-t border-border"
                >
                    <View className="flex-row items-center justify-between p-4" style={{ maxWidth: 960, width: '100%', alignSelf: 'center' }}>
                        <View>
                            <Text className="text-sm text-muted-foreground">{totalSelected} ticket{totalSelected === 1 ? '' : 's'}</Text>
                            <Text className="font-semibold text-card-foreground">Total €{totalPrice}</Text>
                        </View>
                        <Button disabled={!canBuy} onPress={handleStartCheckout}>
                            <Icon as={Ticket} className="size-4" />
                            <Text>Review & Checkout</Text>
                        </Button>
                    </View>
                </NativeOnlyAnimatedView>
            )}
        </View>
    );
}


