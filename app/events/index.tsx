import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Text } from '@/components/ui/text';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppStore } from '@/lib/store';
import { Calendar, Clock, MapPin, Ticket, Users, Search } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function EventsIndexScreen() {
    const { events, artists } = useAppStore();
    const router = useRouter();

    const [query, setQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'stages' | 'concerts'>('stages');

    const getArtistNames = (artistIds: string[], artistNames?: string[]) => {
        const fromIds = artistIds.map(id => artists.find(artist => artist.id === id)?.name).filter(Boolean) as string[];
        const combined = [...fromIds, ...(artistNames || [])];
        return combined.filter(Boolean).join(', ');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'on_sale': return 'bg-green-500';
            case 'sold_out': return 'bg-destructive';
            case 'cancelled': return 'bg-muted';
            case 'coming_soon': return 'bg-amber-500';
            default: return 'bg-muted';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'on_sale': return 'On Sale';
            case 'sold_out': return 'Sold Out';
            case 'cancelled': return 'Cancelled';
            case 'coming_soon': return 'Coming Soon';
            default: return status;
        }
    };

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matches = (e: typeof events[number]) => {
            if (q.length === 0) return true;
            const fields = [e.title, e.city, e.venue, ...(e.artistNames || [])];
            return fields.some(f => (f || '').toLowerCase().includes(q));
        };
        const isConcert = (e: typeof events[number]) => (e.category || '').toLowerCase().includes('concert');
        const isStage = (e: typeof events[number]) => !isConcert(e);
        const list = events.filter(matches);
        return {
            stages: list.filter(isStage),
            concerts: list.filter(isConcert),
        };
    }, [events, query]);

    const safeDate = (dateStr?: string) => {
        if (!dateStr) return null;
        const d = new Date(dateStr);
        return isNaN(d.getTime()) ? null : d;
    };

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-4 gap-4" style={{ maxWidth: 960, width: '100%', alignSelf: 'center' }}>
                <View className="flex-row items-center gap-2 px-1">
                    <Icon as={Search} className="size-4 text-muted-foreground" />
                    <Input className="flex-1" value={query} onChangeText={setQuery} placeholder="Search events, cities, venues" />
                </View>

                <Tabs value={activeTab} onValueChange={(val) => setActiveTab((val as 'stages' | 'concerts'))}>
                    <TabsList>
                        <TabsTrigger value="stages"><Text>Live Stages</Text></TabsTrigger>
                        <TabsTrigger value="concerts"><Text>Live Concerts</Text></TabsTrigger>
                    </TabsList>

                    <TabsContent value="stages" className="gap-3">
                        <View className="gap-3">
                            {filtered.stages.map((event) => {
                                const d = safeDate(event.date);
                                return (
                                    <Card key={event.id}>
                                        <CardContent className="p-0">
                                            <View className="w-full rounded-t-xl overflow-hidden">
                                                <AspectRatio ratio={1}>
                                                    <Image source={{ uri: event.images[0] }} className="w-full h-full" resizeMode="cover" />
                                                </AspectRatio>
                                            </View>
                                            <View className="p-3 gap-2">
                                                <View className="flex-row items-start justify-between">
                                                    <Text className="font-semibold text-card-foreground flex-1 mr-2" numberOfLines={2}>{event.title}</Text>
                                                    <Badge variant="outline" className="bg-transparent border-border text-muted-foreground">
                                                        <Text className="text-xs">{getStatusText(event.status)}</Text>
                                                    </Badge>
                                                </View>
                                                <View className="flex-row items-center gap-3">
                                                    <View className="flex-row items-center gap-1.5">
                                                        <Icon as={MapPin} className="size-3 text-muted-foreground" />
                                                        <Text className="text-xs text-muted-foreground">{event.venue}{event.city ? `, ${event.city}` : ''}</Text>
                                                    </View>
                                                    {!!event.schedule && (
                                                        <View className="flex-row items-center gap-1.5">
                                                            <Icon as={Calendar} className="size-3 text-muted-foreground" />
                                                            <Text className="text-xs text-muted-foreground">{event.schedule}</Text>
                                                        </View>
                                                    )}
                                                </View>
                                                <View className="flex-row items-center gap-2">
                                                    <Icon as={Users} className="size-3 text-muted-foreground" />
                                                    <Text className="text-xs text-muted-foreground" numberOfLines={1}>{getArtistNames(event.artists, event.artistNames)}</Text>
                                                </View>
                                                <View className="flex-row items-center justify-between mt-1">
                                                    <Text className="text-sm font-semibold text-primary">From €{Math.min(...event.ticketTypes.map(t => t.price))}</Text>
                                                    <Button size="sm" onPress={() => router.push(`/events/${event.id}`)} disabled={event.status !== 'on_sale'}>
                                                        <Icon as={Ticket} className="size-4" />
                                                        <Text>Details</Text>
                                                    </Button>
                                                </View>
                                            </View>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                            {filtered.stages.length === 0 && (
                                <Text className="text-muted-foreground">No stage events match your search.</Text>
                            )}
                        </View>
                    </TabsContent>

                    <TabsContent value="concerts" className="gap-3">
                        <View className="gap-3">
                            {filtered.concerts.map((event) => {
                                const d = safeDate(event.date);
                                return (
                                    <Card key={event.id}>
                                        <CardContent className="p-0">
                                            <View className="w-full rounded-t-xl overflow-hidden">
                                                <AspectRatio ratio={1}>
                                                    <Image source={{ uri: event.images[0] }} className="w-full h-full" resizeMode="cover" />
                                                </AspectRatio>
                                            </View>
                                            <View className="p-3 gap-2">
                                                <View className="flex-row items-start justify-between">
                                                    <Text className="font-semibold text-card-foreground flex-1 mr-2" numberOfLines={2}>{event.title}</Text>
                                                    <Badge variant="outline" className="bg-transparent border-border text-muted-foreground">
                                                        <Text className="text-xs">{getStatusText(event.status)}</Text>
                                                    </Badge>
                                                </View>
                                                <View className="flex-row items-center gap-3">
                                                    <View className="flex-row items-center gap-1.5">
                                                        <Icon as={MapPin} className="size-3 text-muted-foreground" />
                                                        <Text className="text-xs text-muted-foreground">{event.venue}{event.city ? `, ${event.city}` : ''}</Text>
                                                    </View>
                                                    <View className="flex-row items-center gap-1.5">
                                                        <Icon as={Calendar} className="size-3 text-muted-foreground" />
                                                        <Text className="text-xs text-muted-foreground">{d ? d.toLocaleDateString() : 'Date TBA'}</Text>
                                                    </View>
                                                </View>
                                                <View className="flex-row items-center gap-2">
                                                    <Icon as={Users} className="size-3 text-muted-foreground" />
                                                    <Text className="text-xs text-muted-foreground" numberOfLines={1}>{getArtistNames(event.artists, event.artistNames)}</Text>
                                                </View>
                                                <View className="flex-row items-center justify-between mt-1">
                                                    <Text className="text-sm font-semibold text-primary">From €{Math.min(...event.ticketTypes.map(t => t.price))}</Text>
                                                    <Button size="sm" onPress={() => router.push(`/events/${event.id}`)} disabled={event.status !== 'on_sale'}>
                                                        <Icon as={Ticket} className="size-4" />
                                                        <Text>Details</Text>
                                                    </Button>
                                                </View>
                                            </View>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                            {filtered.concerts.length === 0 && (
                                <Text className="text-muted-foreground">No concerts match your search.</Text>
                            )}
                        </View>
                    </TabsContent>
                </Tabs>
            </View>
        </ScrollView>
    );
}


