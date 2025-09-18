import { Text } from '@/components/ui/text';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';
import { Stack } from 'expo-router';
import { ChevronDown, MoreVertical, TrendingUp, Clock, Disc3 } from 'lucide-react-native';
import * as React from 'react';
import { Image, View, ScrollView, FlatList, TouchableOpacity, ImageBackground, Dimensions, Platform } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeIn, SlideInDown, useScrollViewOffset, useAnimatedStyle, interpolate, Extrapolation, useSharedValue, withTiming, withRepeat } from 'react-native-reanimated';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useEvent } from 'expo';

import { Icon } from '@/components/ui/icon';
import panikDatabase from '@/panik_music_database.json';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const LOGO = require('@/assets/images/panikman-p2np13kjz2qbewrw8y2ocr0ybpjnuzp9e4ys8ry0tc.png');

const SCREEN_OPTIONS = {
  headerTransparent: false,
  headerTitle: '',
  headerLeft: () => <Image source={LOGO} style={{ width: 40, height: 40, marginLeft: 16 }} resizeMode="contain" />,
};


// --- Get data from scraped database ---
const { width: screenWidth } = Dimensions.get('window');

// Extract data from the scraped database
const featuredArtist = panikDatabase.artists.find(artist => artist.id === "c8dbd3e90131"); // Eleni Foureira with full bio
const hotPicksSongs = panikDatabase.songs.filter(song => song.status === "upcoming").slice(0, 8);
const recentlyAddedSongs = panikDatabase.songs.filter(song => song.status === "new_release").slice(0, 8);
const panikEvent = panikDatabase.events[0]; // Panik Concert 2023
const newsItems = panikDatabase.news.slice(0, 3);

// --- Reusable Components ---

// Removed previous button and 3D logo components from the hero

const SectionHeader = ({ title, actionLabel, onActionPress }: { title: string, actionLabel?: string, onActionPress?: () => void }) => (
  <View className="flex-row justify-between items-center px-4 pb-4 pt-8">
    <Text className="text-2xl font-bold text-primary uppercase tracking-wider">
      {title}
    </Text>
    {actionLabel && (
      <TouchableOpacity onPress={onActionPress}>
        <Text className="text-foreground font-semibold uppercase text-sm">{actionLabel}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const HeroSection = ({ onDiscoverPress }: { onDiscoverPress: () => void }) => {
  const HERO_VIDEO = require('@/assets/videos/panic_hero.mp4');

  // Add state to track if video has been shown at least once to prevent flickering
  const [hasVideoStarted, setHasVideoStarted] = React.useState(false);

  const player = useVideoPlayer(HERO_VIDEO, (player) => {
    player.muted = true;
    // Remove looping for standard playback
    player.loop = false;
  });

  // Use the recommended useEvent hook for better React integration
  const { status, error } = useEvent(player, 'statusChange', {
    status: player.status,
  });

  // Auto-play when ready and mark as started
  React.useEffect(() => {
    if (status === 'readyToPlay') {
      player.play();
      // Mark video as started to prevent flickering on subsequent loads
      if (!hasVideoStarted) {
        setHasVideoStarted(true);
      }
    }
  }, [status, player, hasVideoStarted]);

  // Subtle infinite pan animation for the video content
  const distance = 8; // px
  const panDuration = 6000; // ms
  const panX = useSharedValue(0);
  const panY = useSharedValue(0);
  const amplitude = useSharedValue(1);

  // Track playing to reduce pan while playing
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  React.useEffect(() => {
    panX.value = withRepeat(withTiming(distance, { duration: panDuration }), -1, true);
    panY.value = withRepeat(withTiming(distance, { duration: panDuration }), -1, true);
  }, []);

  React.useEffect(() => {
    amplitude.value = withTiming(isPlaying ? 0 : 1, { duration: 500 });
  }, [isPlaying]);

  // Animation for the scroll indicator
  const bounce = useSharedValue(0);
  React.useEffect(() => {
    bounce.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);
  }, []);

  const panStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (panX.value - distance / 2) * amplitude.value },
      { translateY: (panY.value - distance / 2) * amplitude.value },
    ],
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bounce.value * 6 }],
  }));

  // Manage playback on screen focus to avoid black viewport
  useFocusEffect(
    React.useCallback(() => {
      // On focus: if already ready, ensure playing; if idle, try to replace source
      if (player.status === 'readyToPlay') {
        player.play();
      } else if (player.status === 'idle') {
        // Replace source to force re-attachment on Android after surface loss - using replaceAsync to avoid UI freezes
        player.replaceAsync(HERO_VIDEO)
          .then(() => {
            // Video source replaced successfully
            console.log('Video source replaced successfully');
          })
          .catch((error) => {
            console.warn('Failed to replace video source:', error);
            // Reset hasVideoStarted state if there's an error to allow retry
            setHasVideoStarted(false);
          });
      }

      return () => {
        // On blur: pause to release surface and avoid stale frame
        player.pause();
      };
    }, [player, setHasVideoStarted])
  );

  if (status === 'error') {
    return (
      <View
        className="bg-red-900 items-center justify-center"
        style={{ width: screenWidth, height: (screenWidth * 16) / 9 }}
      >
        <Text className="text-white text-center p-4">
          Video failed to load
        </Text>
      </View>
    );
  }

  return (
    <View
      className="bg-black relative"
      style={{ width: screenWidth, height: (screenWidth * 16) / 9, overflow: 'hidden' }}
    >
      {/* Show loading state until video has started and is ready to prevent flickering */}
      {(!hasVideoStarted || status === 'loading') && (
        <View className="absolute inset-0 items-center justify-center bg-black z-20">
          <View className="items-center">
            <Text className="text-white text-lg mb-2">PANIK</Text>
            <Text className="text-primary text-sm">Loading...</Text>
          </View>
        </View>
      )}

      <Animated.View
        style={[
          {
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            // Hide video until it has properly started to prevent flicker
            opacity: hasVideoStarted && status !== 'loading' ? 1 : 0
          },
          panStyle,
        ]}
        pointerEvents="none"
      >
        <VideoView
          style={{ width: '100%', height: '100%' }}
          player={player}
          fullscreenOptions={{ enable: false }}
          showsTimecodes={false}
          nativeControls={false}
          contentFit="cover"
          allowsPictureInPicture={false}
          startsPictureInPictureAutomatically={false}
          surfaceType={Platform.OS === 'android' ? 'textureView' : undefined}
        />
      </Animated.View>

      {/* Hero Overlay Content */}
      <View className="absolute inset-0 flex-1 justify-end">
        {/* Dark gradient overlay for better text readability */}
        <View className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        <Animated.View
          className="px-8 pb-20 z-10"
          entering={FadeInUp.delay(1000).duration(800)}
        >
          {/* Main Headline */}
          <Animated.View entering={FadeInUp.delay(1200).duration(600)}>
            <Text className="text-white text-5xl font-black tracking-widest text-center mb-2">
              PANIK
            </Text>
            <Text className="text-primary text-3xl font-bold tracking-widest text-center mb-8">
              RECORDS
            </Text>
          </Animated.View>

          {/* Animated scroll indicator (no text) */}
          <Animated.View
            className="items-center"
            entering={FadeInUp.delay(1400).duration(600)}
          >
            <TouchableOpacity onPress={onDiscoverPress} activeOpacity={0.8}>
              <Animated.View style={indicatorStyle} className="items-center">
                <Icon as={ChevronDown} className="text-primary" size={28} />
                <Icon as={ChevronDown} className="text-primary/80" size={24} />
                <Icon as={ChevronDown} className="text-primary/60" size={20} />
              </Animated.View>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
};

const SongCard = ({ song, isHorizontal = false }: { song: any, isHorizontal?: boolean }) => (
  <TouchableOpacity className={isHorizontal ? "flex-row items-center p-4 border-b border-border" : "w-48 mr-4"}>
    <View className={isHorizontal ? "w-16 h-16 bg-muted rounded mr-4 overflow-hidden" : "w-full h-48 bg-muted rounded mb-3 overflow-hidden"}>
      {song.image_url ? (
        <Image
          source={{ uri: song.image_url }}
          className="w-full h-full"
          resizeMode="cover"
          onError={(error) => {
            console.log('Image failed to load for song:', song.title, 'Error:', error.nativeEvent.error);
          }}
          onLoad={() => {
            console.log('Image loaded successfully for song:', song.title);
          }}
        />
      ) : (
        <View className="w-full h-full items-center justify-center">
          <Icon as={Disc3} className="text-muted-foreground" size={isHorizontal ? 24 : 32} />
        </View>
      )}
    </View>

    <View className={isHorizontal ? "flex-1" : ""}>
      <Text className={`font-bold text-foreground mb-1 ${isHorizontal ? 'text-base' : 'text-lg'}`} numberOfLines={1}>
        {song.title}
      </Text>
      <Text className="text-muted-foreground text-sm mb-2">{song.artist}</Text>

      <View className="flex-row items-center">
        {song.status === "upcoming" && (
          <Badge variant="outline">
            <Icon as={Clock} className="text-foreground" size={10} />
            <Text className="text-xs ml-1">Upcoming</Text>
          </Badge>
        )}
        {song.status === "new_release" && (
          <Badge variant="default">
            <Icon as={TrendingUp} className="text-primary-foreground" size={10} />
            <Text className="text-xs ml-1">New</Text>
          </Badge>
        )}
        {song.year && (
          <Text className="text-muted-foreground text-xs ml-2">{song.year}</Text>
        )}
      </View>
    </View>

    {isHorizontal && (
      <TouchableOpacity>
        <Icon as={MoreVertical} className="text-muted-foreground" size={20} />
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);


// --- Main Screen Component ---

export default function Screen() {
  const { setCurrentTrack } = useAppStore();
  const scrollRef = React.useRef<Animated.ScrollView>(null);

  const navigation = useNavigation();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      ...SCREEN_OPTIONS,
    });
  }, [navigation]);

  const handlePlayTrack = (trackId: string) => {
    const track = panikDatabase.songs.find(t => t.id === trackId);
    if (track) {
      console.log("Playing track:", track.title);
    }
  };

  const handleSeeAll = (section: string) => {
    console.log(`See all ${section}`);
  };

  const handleDiscoverPress = () => {
    // Calculate the hero section height and scroll to content below
    const heroHeight = (screenWidth * 16) / 9;
    scrollRef.current?.scrollTo({ y: heroHeight, animated: true });
  };


  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <Animated.ScrollView
        ref={scrollRef}
        className="flex-1 bg-background"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >

        {/* Hero Section */}
        <HeroSection onDiscoverPress={handleDiscoverPress} />

        {/* Hot Picks Section */}
        <Animated.View entering={FadeInUp.delay(200).duration(600)}>
          <SectionHeader
            title="Hot Picks"
            actionLabel="Explore More"
            onActionPress={() => handleSeeAll('hot picks')}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4"
            contentContainerStyle={{ paddingRight: 16 }}
          >
            {hotPicksSongs.map((song, index) => (
              <Animated.View
                key={song.id}
                entering={FadeInUp.delay(300 + (index * 100)).duration(500)}
              >
                <SongCard song={song} />
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Recently Added Section */}
        <Animated.View entering={FadeInUp.delay(400).duration(600)}>
          <SectionHeader
            title="Recently Added"
            actionLabel="Explore More"
            onActionPress={() => handleSeeAll('recently added')}
          />

          <View className="px-4">
            {recentlyAddedSongs.slice(0, 5).map((song, index) => (
              <Animated.View
                key={song.id}
                entering={FadeInUp.delay(500 + (index * 50)).duration(500)}
              >
                <SongCard song={song} isHorizontal={true} />
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Labels Section */}
        <Animated.View entering={FadeInUp.delay(600).duration(600)} className="pb-8">
          <SectionHeader
            title="Labels"
            actionLabel="View All"
            onActionPress={() => handleSeeAll('labels')}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4"
            contentContainerStyle={{ paddingRight: 16 }}
          >
            {/* Official Panik Music Labels */}
            {[
              {
                name: 'PANIK RECORDS',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/03/PANIK-RECORDS-LOGO_withousborders-2.jpg',
                isPrimary: true
              },
              {
                name: 'PANIK PLATINUM',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/03/platinum-1.png',
                isPrimary: false
              },
              {
                name: 'PANIK GOLD',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/03/gold-1.png',
                isPrimary: false
              },
              {
                name: 'PANIK OXYGEN',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/03/PANIK-OXYGEN-BLACK-LETTERSmiuni.png',
                isPrimary: false
              },
              {
                name: 'PANIK RELATIONS',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/09/Panik-relations-3.png',
                isPrimary: false
              },
              {
                name: 'EVERYDAY RECORDS',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/09/Everyday-Records-logo.png',
                isPrimary: false
              },
              {
                name: 'PLASTIK',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/09/Plastik.png',
                isPrimary: false
              },
              {
                name: 'LITTLE PANIK',
                imageUrl: 'https://panikmusic.gr/wp-content/uploads/2020/09/little-panik-1.png',
                isPrimary: false
              },
            ].map((label, index) => (
              <Animated.View
                key={label.name}
                entering={FadeInUp.delay(700 + (index * 80)).duration(500)}
                className="items-center mr-4"
              >
                <TouchableOpacity
                  className="w-20 h-20 bg-card rounded-lg p-2 shadow-sm border border-border/20"
                  activeOpacity={0.8}
                >
                  <Image
                    source={{ uri: label.imageUrl }}
                    className="w-full h-full"
                    resizeMode="contain"
                    onError={(error) => {
                      console.log('Label image failed to load:', label.name, 'Error:', error.nativeEvent.error);
                    }}
                  />
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>

          <Animated.Text
            entering={FadeIn.delay(1400).duration(600)}
            className="text-center text-muted-foreground text-sm mt-6 leading-relaxed px-6"
          >
            Official record labels from the Panik Music family, showcasing the finest Greek and international artists.
          </Animated.Text>
        </Animated.View>

      </Animated.ScrollView>
    </>
  );
}