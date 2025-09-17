import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useAppStore } from '@/lib/store';
import { Calendar, Clock, Play, Star, Users } from 'lucide-react-native';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function TVScreen() {
    const { content, artists } = useAppStore();

    const getArtistName = (artistId?: string) => {
        if (!artistId) return null;
        return artists.find(artist => artist.id === artistId)?.name;
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'behind_scenes': return 'bg-blue-500';
            case 'live_performance': return 'bg-red-500';
            case 'interview': return 'bg-green-500';
            case 'documentary': return 'bg-purple-500';
            case 'news': return 'bg-orange-500';
            default: return 'bg-muted';
        }
    };

    const getCategoryText = (category: string) => {
        switch (category) {
            case 'behind_scenes': return 'Behind the Scenes';
            case 'live_performance': return 'Live Performance';
            case 'interview': return 'Interview';
            case 'documentary': return 'Documentary';
            case 'news': return 'News';
            default: return category;
        }
    };

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-6">
                {/* Header */}
                <View className="mb-6">
                    <Text className="text-3xl font-bold text-foreground mb-2">Panik TV</Text>
                    <Text className="text-muted-foreground">
                        Watch exclusive content, behind-the-scenes footage, and live performances.
                    </Text>
                </View>

                {/* Featured Content */}
                <View className="mb-8">
                    <Text className="text-xl font-semibold text-foreground mb-4">Featured Content</Text>
                    {content.filter(item => item.isFeatured).map((item) => (
                        <Card key={item.id} className="mb-4">
                            <CardContent className="p-0">
                                <View className="relative">
                                    <Image
                                        source={{ uri: item.thumbnail }}
                                        className="w-full h-48 rounded-t-xl"
                                        resizeMode="cover"
                                    />
                                    <View className="absolute top-3 left-3">
                                        <Badge className={`${getCategoryColor(item.category)} text-white`}>
                                            <Text>{getCategoryText(item.category)}</Text>
                                        </Badge>
                                    </View>
                                    <View className="absolute top-3 right-3">
                                        <Badge className="bg-black/70 text-white">
                                            <Text>{formatDuration(item.duration)}</Text>
                                        </Badge>
                                    </View>
                                    <TouchableOpacity className="absolute inset-0 items-center justify-center">
                                        <View className="bg-black/50 rounded-full p-4">
                                            <Icon as={Play} className="size-8 text-white" />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                                <View className="p-4 gap-3">
                                    <View className="flex-row items-start justify-between">
                                        <Text className="text-lg font-semibold text-card-foreground flex-1">{item.title}</Text>
                                        {item.isExclusive && (
                                            <Badge className="bg-yellow-500 text-black ml-2">
                                                <Icon as={Star} className="size-3 mr-1" />
                                                <Text>Exclusive</Text>
                                            </Badge>
                                        )}
                                    </View>
                                    <Text className="text-sm text-muted-foreground">{item.description}</Text>
                                    {getArtistName(item.artistId) && (
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={Users} className="size-4 text-muted-foreground" />
                                            <Text className="text-sm text-muted-foreground">
                                                Featuring {getArtistName(item.artistId)}
                                            </Text>
                                        </View>
                                    )}
                                    <View className="flex-row items-center gap-2">
                                        <Icon as={Calendar} className="size-4 text-muted-foreground" />
                                        <Text className="text-sm text-muted-foreground">
                                            {new Date(item.publishDate).toLocaleDateString()}
                                        </Text>
                                    </View>
                                    <Button className="w-full">
                                        <Icon as={Play} className="size-4" />
                                        <Text>Watch Now</Text>
                                    </Button>
                                </View>
                            </CardContent>
                        </Card>
                    ))}
                </View>

                {/* All Content */}
                <View className="gap-4">
                    <Text className="text-xl font-semibold text-foreground">All Content</Text>
                    {content.map((item) => (
                        <Card key={item.id}>
                            <CardContent className="p-4">
                                <View className="flex-row gap-4">
                                    <View className="relative">
                                        <Image
                                            source={{ uri: item.thumbnail }}
                                            className="w-24 h-16 rounded-lg"
                                            resizeMode="cover"
                                        />
                                        <View className="absolute bottom-1 right-1">
                                            <Badge className="bg-black/70 text-white text-xs">
                                                <Text>{formatDuration(item.duration)}</Text>
                                            </Badge>
                                        </View>
                                        <TouchableOpacity className="absolute inset-0 items-center justify-center">
                                            <View className="bg-black/50 rounded-full p-2">
                                                <Icon as={Play} className="size-4 text-white" />
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                    <View className="flex-1 gap-2">
                                        <View className="flex-row items-start justify-between">
                                            <Text className="font-semibold text-card-foreground flex-1" numberOfLines={2}>
                                                {item.title}
                                            </Text>
                                            {item.isExclusive && (
                                                <Badge className="bg-yellow-500 text-black ml-2">
                                                    <Icon as={Star} className="size-3" />
                                                </Badge>
                                            )}
                                        </View>
                                        <Text className="text-sm text-muted-foreground" numberOfLines={2}>
                                            {item.description}
                                        </Text>
                                        <View className="flex-row items-center gap-4">
                                            <Badge className={`${getCategoryColor(item.category)} text-white`}>
                                                <Text>{getCategoryText(item.category)}</Text>
                                            </Badge>
                                            <View className="flex-row items-center gap-1">
                                                <Icon as={Calendar} className="size-3 text-muted-foreground" />
                                                <Text className="text-xs text-muted-foreground">
                                                    {new Date(item.publishDate).toLocaleDateString()}
                                                </Text>
                                            </View>
                                        </View>
                                        {getArtistName(item.artistId) && (
                                            <Text className="text-xs text-muted-foreground">
                                                Featuring {getArtistName(item.artistId)}
                                            </Text>
                                        )}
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
