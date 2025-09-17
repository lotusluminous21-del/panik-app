import { create } from 'zustand';
import { Artist, Album, Song, Label, Event, Product, Content, CartItem } from './types';
import {
    mockArtists,
    mockTracks,
    mockAlbums,
    mockLabels,
    mockEvents,
    mockProducts,
    mockContent,
    getFeaturedArtists,
} from './mockData';

interface AppState {
    // Data
    artists: Artist[];
    albums: Album[];
    tracks: Song[];
    labels: Label[];
    events: Event[];
    products: Product[];
    content: Content[];

    // User state
    favoriteArtists: string[];
    currentPlaylist: string[];
    currentTrack: Song | null;
    isPlaying: boolean;
    cart: CartItem[];

    // UI state
    selectedTab: string;
    searchQuery: string;

    // Actions
    toggleFavoriteArtist: (artistId: string) => void;

    setCurrentTrack: (track: Song | null) => void;
    togglePlayback: () => void;
    addToPlaylist: (trackId: string) => void;
    removeFromPlaylist: (trackId: string) => void;
    clearPlaylist: () => void;

    // Cart actions
    addToCart: (productId: string, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateCartQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getCartItemCount: () => number;

    setSelectedTab: (tab: string) => void;
    setSearchQuery: (query: string) => void;

    // Getters
    getFeaturedData: () => {
        artists: Artist[];
    };
}

export const useAppStore = create<AppState>((set, get) => ({
    // Initial data
    artists: mockArtists,
    albums: mockAlbums,
    tracks: mockTracks,
    labels: mockLabels,
    events: mockEvents,
    products: mockProducts,
    content: mockContent,

    // Initial user state
    favoriteArtists: [],
    currentPlaylist: [],
    currentTrack: null,
    isPlaying: false,
    cart: [],

    // Initial UI state
    selectedTab: 'home',
    searchQuery: '',

    // Favorite artists actions
    toggleFavoriteArtist: (artistId: string) => {
        const { favoriteArtists } = get();
        const isFavorite = favoriteArtists.includes(artistId);

        set({
            favoriteArtists: isFavorite
                ? favoriteArtists.filter(id => id !== artistId)
                : [...favoriteArtists, artistId]
        });
    },

    // Music player actions
    setCurrentTrack: (track: Song | null) => {
        set({ currentTrack: track, isPlaying: track !== null });
    },

    togglePlayback: () => {
        const { isPlaying, currentTrack } = get();
        set({ isPlaying: currentTrack ? !isPlaying : false });
    },

    addToPlaylist: (trackId: string) => {
        const { currentPlaylist } = get();
        if (!currentPlaylist.includes(trackId)) {
            set({ currentPlaylist: [...currentPlaylist, trackId] });
        }
    },

    removeFromPlaylist: (trackId: string) => {
        const { currentPlaylist } = get();
        set({ currentPlaylist: currentPlaylist.filter(id => id !== trackId) });
    },

    clearPlaylist: () => {
        set({ currentPlaylist: [] });
    },

    // Cart actions
    addToCart: (productId: string, quantity: number = 1) => {
        const { cart } = get();
        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            set({
                cart: cart.map(item =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            });
        } else {
            set({ cart: [...cart, { productId, quantity }] });
        }
    },

    removeFromCart: (productId: string) => {
        const { cart } = get();
        set({ cart: cart.filter(item => item.productId !== productId) });
    },

    updateCartQuantity: (productId: string, quantity: number) => {
        const { cart } = get();
        if (quantity <= 0) {
            set({ cart: cart.filter(item => item.productId !== productId) });
        } else {
            set({
                cart: cart.map(item =>
                    item.productId === productId
                        ? { ...item, quantity }
                        : item
                )
            });
        }
    },

    clearCart: () => {
        set({ cart: [] });
    },

    getCartItemCount: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    // UI actions
    setSelectedTab: (tab: string) => {
        set({ selectedTab: tab });
    },

    setSearchQuery: (query: string) => {
        set({ searchQuery: query });
    },

    // Getters
    getFeaturedData: () => {
        return {
            artists: getFeaturedArtists(),
        };
    }
}));
