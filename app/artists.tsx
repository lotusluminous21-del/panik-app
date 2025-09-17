import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useAppStore } from '@/lib/store';
import { Heart, Music, Play, Users } from 'lucide-react-native';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function ArtistsScreen() {
    const { artists, toggleFavoriteArtist, favoriteArtists, setCurrentTrack, tracks } = useAppStore();

    const handlePlayArtist = (artistId: string) => {
        const artistTracks = tracks.filter(track => track.artistId === artistId);
        if (artistTracks.length > 0) {
            setCurrentTrack(artistTracks[0]);
        }
    };

    const handleToggleFavorite = (artistId: string) => {
        toggleFavoriteArtist(artistId);
    };

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-6">
                {/* Header */}
                <View className="mb-6">
                    <Text className="text-3xl font-bold text-foreground mb-2">Artists</Text>
                    <Text className="text-muted-foreground">
                        Discover our amazing artists, explore their music, and follow their journey.
                    </Text>
                </View>

                {/* Featured Artists */}
                <View className="mb-8">
                    <Text className="text-xl font-semibold text-foreground mb-4">Featured Artists</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-4">
                        {artists.filter(artist => artist.isFeatured).map((artist) => (
                            <Card key={artist.id} className="w-64">
                                <CardContent className="p-0">
                                    <Image
                                        source={{ uri: artist.profileImage }}
                                        className="w-full h-48 rounded-t-xl"
                                        resizeMode="cover"
                                    />
                                    <View className="p-4 gap-3">
                                        <View className="flex-row items-center justify-between">
                                            <Text className="text-lg font-semibold text-card-foreground">{artist.name}</Text>
                                            <TouchableOpacity
                                                onPress={() => handleToggleFavorite(artist.id)}
                                                className="p-1"
                                            >
                                                <Icon
                                                    as={Heart}
                                                    className={`size-5 ${favoriteArtists.includes(artist.id) ? 'text-destructive fill-destructive' : 'text-muted-foreground'}`}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                        <Text className="text-sm text-muted-foreground">{artist.bio}</Text>
                                        <View className="flex-row items-center gap-4">
                                            <View className="flex-row items-center gap-1">
                                                <Icon as={Users} className="size-4 text-muted-foreground" />
                                                <Text className="text-xs text-muted-foreground">
                                                    {artist.followerCount.toLocaleString()}
                                                </Text>
                                            </View>
                                            <View className="flex-row items-center gap-1">
                                                <Icon as={Music} className="size-4 text-muted-foreground" />
                                                <Text className="text-xs text-muted-foreground">
                                                    {artist.topTracks.length} tracks
                                                </Text>
                                            </View>
                                        </View>
                                        <View className="flex-row gap-2">
                                            <Button
                                                onPress={() => handlePlayArtist(artist.id)}
                                                className="flex-1"
                                                size="sm"
                                            >
                                                <Icon as={Play} className="size-4" />
                                                <Text>Play</Text>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                className="flex-1"
                                                size="sm"
                                            >
                                                <Text>View Profile</Text>
                                            </Button>
                                        </View>
                                    </View>
                                </CardContent>
                            </Card>
                        ))}
                    </ScrollView>
                </View>

                {/* All Artists */}
                <View className="gap-4">
                    <Text className="text-xl font-semibold text-foreground">All Artists</Text>
                    {artists.map((artist) => (
                        <Card key={artist.id}>
                            <CardContent className="p-4">
                                <View className="flex-row items-center gap-4">
                                    <Image
                                        source={{ uri: artist.profileImage }}
                                        className="w-16 h-16 rounded-full"
                                        resizeMode="cover"
                                    />
                                    <View className="flex-1 gap-1">
                                        <View className="flex-row items-center justify-between">
                                            <Text className="font-semibold text-card-foreground">{artist.name}</Text>
                                            <TouchableOpacity
                                                onPress={() => handleToggleFavorite(artist.id)}
                                                className="p-1"
                                            >
                                                <Icon
                                                    as={Heart}
                                                    className={`size-4 ${favoriteArtists.includes(artist.id) ? 'text-destructive fill-destructive' : 'text-muted-foreground'}`}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                        <Text className="text-sm text-muted-foreground" numberOfLines={2}>
                                            {artist.bio}
                                        </Text>
                                        <View className="flex-row items-center gap-4">
                                            <Text className="text-xs text-muted-foreground">
                                                {artist.genres.join(', ')}
                                            </Text>
                                            <View className="flex-row items-center gap-1">
                                                <Icon as={Users} className="size-3 text-muted-foreground" />
                                                <Text className="text-xs text-muted-foreground">
                                                    {artist.followerCount.toLocaleString()}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                    <Button
                                        onPress={() => handlePlayArtist(artist.id)}
                                        size="sm"
                                        variant="outline"
                                    >
                                        <Icon as={Play} className="size-4" />
                                    </Button>
                                </View>
                            </CardContent>
                        </Card>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}
