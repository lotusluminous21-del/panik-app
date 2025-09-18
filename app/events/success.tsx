import { View, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { CheckCircle2 } from 'lucide-react-native';
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/lib/store';


export default function SuccessScreen() {
    const router = useRouter();
    const { lastTicketOrder, events, requestResetEventsStack } = useAppStore();
    const event = events.find(e => e.id === lastTicketOrder?.eventId);

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-8 items-center gap-6" style={{ maxWidth: 720, width: '100%', alignSelf: 'center' }}>
                <Animated.View entering={ZoomIn.duration(600)}>
                    <Icon as={CheckCircle2} size={84} className="text-green-500" />
                </Animated.View>
                {/* headline */}
                <Animated.View entering={FadeInUp.delay(150).duration(450)} className="items-center">
                    <Text className="text-2xl font-bold text-foreground mb-1">Payment Successful</Text>
                    <Text className="text-muted-foreground text-center">Your tickets are confirmed. A confirmation email has been sent.</Text>
                </Animated.View>

                {/* order details */}
                <Animated.View entering={FadeInUp.delay(350).duration(500)} className="w-full">
                    <Card className="w-full">
                        <CardContent className="p-4 gap-2">
                            <Text className="font-semibold text-card-foreground">Order Details</Text>
                            {event && lastTicketOrder ? (
                                <>
                                    <Text className="text-muted-foreground">{event.title}</Text>
                                    <View className="mt-1 gap-1">
                                        {lastTicketOrder.items.map((it) => {
                                            const type = event.ticketTypes.find(t => t.id === it.ticketTypeId);
                                            if (!type) return null;
                                            return (
                                                <Text key={type.id} className="text-muted-foreground">{type.name} × {it.quantity}</Text>
                                            );
                                        })}
                                    </View>
                                    <Text className="text-muted-foreground">To: {lastTicketOrder.purchaserName} ({lastTicketOrder.purchaserEmail})</Text>
                                    <Text className="text-primary font-semibold mt-2">Paid €{lastTicketOrder.totalAmount}</Text>
                                </>
                            ) : (
                                <Text className="text-muted-foreground">No order data.</Text>
                            )}
                        </CardContent>
                    </Card>
                </Animated.View>

                {/* actions */}
                <Animated.View entering={FadeInUp.delay(500).duration(500)} className="flex-row gap-2 w-full">
                    <Button className="flex-1" variant="outline" onPress={() => { requestResetEventsStack(); router.replace('/events'); }}>
                        <Text>Back to Events</Text>
                    </Button>
                    <Button className="flex-1" onPress={() => { requestResetEventsStack(); router.replace('/'); }}>
                        <Text>Go Home</Text>
                    </Button>
                </Animated.View>

            </View>
        </ScrollView>
    );
}


