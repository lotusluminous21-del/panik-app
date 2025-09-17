import { Artist, Album, Song, Label, Event, Product, Content } from './types';

// Create mock data directly to avoid JSON import property configuration issues
const mockArtists: Artist[] = [
    {
        id: 'artist_1',
        name: 'Sample Artist 1',
        type: 'Solo',
        bio: 'A talented solo artist',
        achievements: ['Award 1', 'Award 2'],
        genres: ['Pop', 'Rock'],
        topTracks: [], // Will be populated after songs
        social_stats: {
            streams: '1M',
            youtube_views: '500K',
        },
        songs: [],
        events: [],
        profileImage: 'https://picsum.photos/seed/artist1/300/300',
        followerCount: 150000,
        isFeatured: true,
    },
    {
        id: 'artist_2',
        name: 'Sample Artist 2',
        type: 'Band',
        bio: 'An amazing band',
        achievements: ['Grammy Award'],
        genres: ['Rock', 'Alternative'],
        topTracks: [], // Will be populated after songs
        social_stats: {
            streams: '2M',
            youtube_views: '1M',
        },
        songs: [],
        events: [],
        profileImage: 'https://picsum.photos/seed/artist2/300/300',
        followerCount: 250000,
        isFeatured: true,
    },
    {
        id: 'artist_3',
        name: 'Sample Artist 3',
        type: 'Solo',
        bio: 'Rising star',
        achievements: [],
        genres: ['Electronic', 'Pop'],
        topTracks: [], // Will be populated after songs
        social_stats: {
            streams: '800K',
            youtube_views: '300K',
        },
        songs: [],
        events: [],
        profileImage: 'https://picsum.photos/seed/artist3/300/300',
        followerCount: 80000,
        isFeatured: false,
    },
];

const mockSongs: Song[] = [
    {
        id: 'song_1',
        title: 'Hit Song 1',
        artist: 'Sample Artist 1',
        artistId: 'artist_1',
        albumId: 'album_artist_1',
        year: '2024',
        status: 'released',
        collaborators: [],
        playCount: 1500000,
        duration: 210,
    },
    {
        id: 'song_2',
        title: 'Rock Anthem',
        artist: 'Sample Artist 2',
        artistId: 'artist_2',
        albumId: 'album_artist_2',
        year: '2024',
        status: 'released',
        collaborators: [],
        playCount: 2200000,
        duration: 180,
    },
    {
        id: 'song_3',
        title: 'Electronic Beat',
        artist: 'Sample Artist 3',
        artistId: 'artist_3',
        albumId: 'album_artist_3',
        year: '2024',
        status: 'released',
        collaborators: [],
        playCount: 800000,
        duration: 195,
    },
];

// Add top tracks to artists
mockArtists.forEach(artist => {
    const artistSongs = mockSongs.filter(song => song.artistId === artist.id);
    artist.topTracks = artistSongs
        .sort((a, b) => (b.playCount || 0) - (a.playCount || 0))
        .slice(0, 5);
});

const mockAlbums: Album[] = [
    {
        id: 'album_artist_1',
        title: 'Sample Artist 1\'s Hits',
        artistId: 'artist_1',
        releaseDate: '2024-01-01',
        coverImage: 'https://picsum.photos/seed/album_artist_1/300/300',
        tracks: mockSongs.filter(song => song.artistId === 'artist_1'),
        genre: 'Pop',
    },
    {
        id: 'album_artist_2',
        title: 'Sample Artist 2\'s Hits',
        artistId: 'artist_2',
        releaseDate: '2024-01-01',
        coverImage: 'https://picsum.photos/seed/album_artist_2/300/300',
        tracks: mockSongs.filter(song => song.artistId === 'artist_2'),
        genre: 'Rock',
    },
];

export const mockLabels: Label[] = [
    {
        id: 'panik_records',
        name: 'PANIK RECORDS',
        logo: 'https://panikmusic.gr/wp-content/uploads/2021/02/panik-records.png',
        color: '#ED1D26',
        isActive: true,
        artists: [],
    },
    {
        id: 'panik_platinum',
        name: 'PANIK PLATINUM',
        logo: 'https://panikmusic.gr/wp-content/uploads/2021/02/panik-platinum.png',
        color: '#C0C0C0',
        isActive: false,
        artists: [],
    },
];

export const mockEvents: Event[] = [
    {
        id: 'event_1',
        name: 'PANIK Summer Festival 2024',
        title: 'PANIK Summer Festival 2024',
        date: '2024-07-15',
        venue: 'Athens Olympic Stadium',
        city: 'Athens',
        description: 'The biggest music festival in Greece featuring top PANIK artists',
        isFeatured: true,
        ticketTypes: [
            { id: 'regular', name: 'Regular', price: 35, available: 500 },
            { id: 'vip', name: 'VIP', price: 85, available: 100 },
        ],
        images: ['https://picsum.photos/seed/event1/600/400'],
        status: 'on_sale',
        artists: ['artist_1', 'artist_2'],
    },
    {
        id: 'event_2',
        name: 'Intimate Acoustic Night',
        title: 'Intimate Acoustic Night',
        date: '2024-08-20',
        venue: 'Gazarte',
        city: 'Athens',
        description: 'Acoustic performances by emerging PANIK artists',
        isFeatured: false,
        ticketTypes: [
            { id: 'regular', name: 'Regular', price: 20, available: 200 },
        ],
        images: ['https://picsum.photos/seed/event2/600/400'],
        status: 'coming_soon',
        artists: ['artist_3'],
    },
];

export const mockProducts: Product[] = [
    {
        id: 'merch_1',
        name: 'PANIK Records T-Shirt',
        price: 25,
        image: 'https://picsum.photos/seed/tshirt/300/300',
        images: ['https://picsum.photos/seed/tshirt/300/300', 'https://picsum.photos/seed/tshirt2/300/300'],
        description: 'Official PANIK Records merchandise',
        category: 'clothing',
        isFeatured: true,
        isLimitedEdition: false,
        artistId: 'artist_1',
        stock: 50,
    },
    {
        id: 'merch_2',
        name: 'Artist Collection Vinyl',
        price: 35,
        image: 'https://picsum.photos/seed/vinyl/300/300',
        images: ['https://picsum.photos/seed/vinyl/300/300'],
        description: 'Limited edition vinyl collection',
        category: 'music',
        isFeatured: true,
        isLimitedEdition: true,
        artistId: 'artist_1',
        stock: 25,
    },
];

export const mockContent: Content[] = [
    {
        id: 'content_1',
        title: 'Behind the Scenes: Studio Sessions',
        type: 'video',
        thumbnail: 'https://picsum.photos/seed/studio/400/225',
        duration: 754, // 12:34 in seconds
        description: 'Exclusive footage from our artists recording sessions',
        isFeatured: true,
        category: 'documentary',
        isExclusive: true,
        artistId: 'artist_1',
        publishDate: '2024-06-01',
    },
    {
        id: 'content_2',
        title: 'Artist Interviews: The Journey',
        type: 'interview',
        thumbnail: 'https://picsum.photos/seed/interview/400/225',
        duration: 1515, // 25:15 in seconds
        description: 'In-depth conversations with PANIK artists',
        isFeatured: false,
        category: 'interview',
        isExclusive: false,
        artistId: 'artist_2',
        publishDate: '2024-05-15',
    },
];

export {
    mockArtists,
    mockSongs as mockTracks,
    mockAlbums,
};

// Helper Functions
export const getArtistById = (id: string): Artist | undefined => {
    return mockArtists.find(artist => artist.id === id);
};

export const getAlbumById = (id: string): Album | undefined => {
    return mockAlbums.find(album => album.id === id);
};

export const getSongById = (id: string): Song | undefined => {
    return mockSongs.find(song => song.id === id);
};

export const getFeaturedArtists = (): Artist[] => {
    return mockArtists.filter(artist => artist.isFeatured);
};

export const getLabels = (): Label[] => {
    return mockLabels;
};