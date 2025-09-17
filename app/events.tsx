import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useAppStore } from '@/lib/store';
import { Calendar, Clock, MapPin, Ticket, Users } from 'lucide-react-native';
import { View, ScrollView, Image } from 'react-native';

export default function EventsScreen() {
    const { events, artists } = useAppStore();

    const getArtistNames = (artistIds: string[]) => {
        return artistIds.map(id => artists.find(artist => artist.id === id)?.name).filter(Boolean).join(', ');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'on_sale': return 'bg-green-500';
            case 'sold_out': return 'bg-destructive';
            case 'cancelled': return 'bg-muted';
            default: return 'bg-muted';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'on_sale': return 'On Sale';
            case 'sold_out': return 'Sold Out';
            case 'cancelled': return 'Cancelled';
            default: return status;
        }
    };

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-6">
                {/* Header */}
                <View className="mb-6">
                    <Text className="text-3xl font-bold text-foreground mb-2">Events</Text>
                    <Text className="text-muted-foreground">
                        Find upcoming concerts, festivals, and exclusive Panik events near you.
                    </Text>
                </View>

                {/* Featured Events */}
                <View className="mb-8">
                    <Text className="text-xl font-semibold text-foreground mb-4">Featured Events</Text>
                    {events.filter(event => event.isFeatured).map((event) => (
                        <Card key={event.id} className="mb-4">
                            <CardContent className="p-0">
                                <Image
                                    source={{ uri: event.images[0] }}
                                    className="w-full h-48 rounded-t-xl"
                                    resizeMode="cover"
                                />
                                <View className="p-4 gap-4">
                                    <View className="flex-row items-start justify-between">
                                        <View className="flex-1">
                                            <Text className="text-lg font-semibold text-card-foreground mb-1">{event.title}</Text>
                                            <View className="flex-row items-center gap-2 mb-2">
                                                <Icon as={MapPin} className="size-4 text-muted-foreground" />
                                                <Text className="text-sm text-muted-foreground">{event.venue}, {event.city}</Text>
                                            </View>
                                            <View className="flex-row items-center gap-2 mb-2">
                                                <Icon as={Calendar} className="size-4 text-muted-foreground" />
                                                <Text className="text-sm text-muted-foreground">
                                                    {new Date(event.date).toLocaleDateString('en-US', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </Text>
                                            </View>
                                            <View className="flex-row items-center gap-2 mb-2">
                                                <Icon as={Clock} className="size-4 text-muted-foreground" />
                                                <Text className="text-sm text-muted-foreground">
                                                    {new Date(event.date).toLocaleTimeString('en-US', {
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </Text>
                                            </View>
                                        </View>
                                        <Badge className={`${getStatusColor(event.status)} text-white`}>
                                            <Text>{getStatusText(event.status)}</Text>
                                        </Badge>
                                    </View>

                                    <Text className="text-sm text-muted-foreground mb-3">{event.description}</Text>

                                    <View className="flex-row items-center gap-2 mb-3">
                                        <Icon as={Users} className="size-4 text-muted-foreground" />
                                        <Text className="text-sm text-muted-foreground">
                                            {getArtistNames(event.artists)}
                                        </Text>
                                    </View>

                                    <View className="gap-2">
                                        {event.ticketTypes.map((ticketType, index) => (
                                            <View key={index} className="flex-row items-center justify-between p-3 bg-muted/50 rounded-lg">
                                                <View className="flex-1">
                                                    <Text className="font-semibold text-card-foreground">{ticketType.name}</Text>
                                                    <Text className="text-sm text-muted-foreground">
                                                        {ticketType.available} available
                                                    </Text>
                                                </View>
                                                <View className="items-end">
                                                    <Text className="font-semibold text-card-foreground">€{ticketType.price}</Text>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        disabled={event.status !== 'on_sale' || ticketType.available === 0}
                                                    >
                                                        <Icon as={Ticket} className="size-4" />
                                                        <Text>Buy</Text>
                                                    </Button>
                                                </View>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            </CardContent>
                        </Card>
                    ))}
                </View>

                {/* All Events */}
                <View className="gap-4">
                    <Text className="text-xl font-semibold text-foreground">All Events</Text>
                    {events.map((event) => (
                        <Card key={event.id}>
                            <CardContent className="p-4">
                                <View className="flex-row gap-4">
                                    <Image
                                        source={{ uri: event.images[0] }}
                                        className="w-20 h-20 rounded-lg"
                                        resizeMode="cover"
                                    />
                                    <View className="flex-1 gap-2">
                                        <View className="flex-row items-start justify-between">
                                            <Text className="font-semibold text-card-foreground flex-1">{event.title}</Text>
                                            <Badge className={`${getStatusColor(event.status)} text-white ml-2`}>
                                                <Text>{getStatusText(event.status)}</Text>
                                            </Badge>
                                        </View>
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={MapPin} className="size-3 text-muted-foreground" />
                                            <Text className="text-xs text-muted-foreground">{event.city}</Text>
                                        </View>
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={Calendar} className="size-3 text-muted-foreground" />
                                            <Text className="text-xs text-muted-foreground">
                                                {new Date(event.date).toLocaleDateString()}
                                            </Text>
                                        </View>
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={Users} className="size-3 text-muted-foreground" />
                                            <Text className="text-xs text-muted-foreground">
                                                {event.artists.length} artists
                                            </Text>
                                        </View>
                                        <View className="flex-row items-center justify-between">
                                            <Text className="text-sm font-semibold text-primary">
                                                From €{Math.min(...event.ticketTypes.map(t => t.price))}
                                            </Text>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                disabled={event.status !== 'on_sale'}
                                            >
                                                <Text>View Details</Text>
                                            </Button>
                                        </View>
                                    </View>
                                </View>
                            </CardContent>
                        </Card>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}
