import { create } from 'zustand';
import { Artist, Album, Song, Label, Event, Product, Content, CartItem, TicketOrderDraft, TicketOrder } from './types';
import {
    mockArtists,
    mockTracks,
    mockAlbums,
    mockLabels,
    mockProducts,
    mockContent,
    getFeaturedArtists,
} from './mockData';
import { eventsFromJson } from './eventsFromJson';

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

    // Tickets / checkout state
    ticketDraft: TicketOrderDraft | null;
    lastTicketOrder: TicketOrder | null;
    startTicketOrder: (draft: TicketOrderDraft) => void;
    cancelTicketOrder: () => void;
    confirmTicketOrder: (details: { name: string; email: string; }) => TicketOrder | null;

    // Navigation intents
    shouldResetEventsStack: boolean;
    requestResetEventsStack: () => void;
    clearResetEventsStack: () => void;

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
    events: eventsFromJson,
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
    shouldResetEventsStack: false,

    // Tickets
    ticketDraft: null,
    lastTicketOrder: null,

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

    // Navigation intents
    requestResetEventsStack: () => {
        set({ shouldResetEventsStack: true });
    },

    clearResetEventsStack: () => {
        set({ shouldResetEventsStack: false });
    },

    // Ticket flow actions
    startTicketOrder: (draft: TicketOrderDraft) => {
        set({ ticketDraft: draft });
    },

    cancelTicketOrder: () => {
        set({ ticketDraft: null });
    },

    confirmTicketOrder: ({ name, email }) => {
        const { ticketDraft, events } = get();
        if (!ticketDraft) return null;

        const event = events.find(e => e.id === ticketDraft.eventId);
        if (!event) return null;

        // Sanitize items (remove zero/negative quantities)
        const sanitizedItems = (ticketDraft.items || []).filter(i => i.quantity > 0);
        if (sanitizedItems.length === 0) return null;

        // Compute total
        const totalAmount = sanitizedItems.reduce((sum, item) => {
            const type = event.ticketTypes.find(t => t.id === item.ticketTypeId);
            const price = type ? type.price : 0;
            return sum + price * item.quantity;
        }, 0);

        // Update events availability immutably per item
        const updatedEvents = events.map(e => {
            if (e.id !== event.id) return e;
            return {
                ...e,
                ticketTypes: e.ticketTypes.map(t => {
                    const sel = sanitizedItems.find(i => i.ticketTypeId === t.id);
                    if (!sel) return t;
                    return { ...t, available: Math.max(0, t.available - sel.quantity) };
                })
            };
        });

        const order: TicketOrder = {
            eventId: ticketDraft.eventId,
            items: sanitizedItems,
            purchaserName: name,
            purchaserEmail: email,
            totalAmount,
            createdAt: new Date().toISOString(),
        };

        set({
            events: updatedEvents,
            lastTicketOrder: order,
            ticketDraft: null,
        });

        return order;
    },

    // Getters
    getFeaturedData: () => {
        return {
            artists: getFeaturedArtists(),
        };
    }
}));
