// lib/types.ts

export interface Artist {
    id: string;
    name: string;
    type?: string;
    bio?: string;
    achievements?: string[];
    genres: string[]; // Make non-optional
    topTracks: Song[]; // Make non-optional
    social_stats?: {
        streams?: string;
        youtube_views?: string;
    };
    songs?: string[];
    events?: string[];
    profileImage?: string; // Will add placeholder
    followerCount: number; // Make non-optional
    isFeatured?: boolean; // Will generate
}

export interface Song {
    id: string;
    title: string;
    artist: string;
    artistId?: string; // Will add this field for linking
    albumId?: string; // Will generate mock albums
    year: string;
    status?: string;
    collaborators?: string[];
    playCount?: number; // Will generate
    duration?: number; // Will generate
}

export interface Album {
    id: string;
    title: string;
    artistId: string;
    releaseDate: string;
    coverImage: string; // Will use placeholder
    tracks: Song[];
    genre: string; // Will infer or set default
}


export interface Event {
    id: string;
    name: string;
    title: string; // Display title
    date: string;
    time?: string;
    schedule?: string;
    venue: string;
    city: string;
    description: string;
    performers_count?: number;
    sponsors?: string[];
    isFeatured?: boolean;
    ticketTypes: TicketType[];
    images: string[];
    status: 'on_sale' | 'sold_out' | 'coming_soon' | 'cancelled';
    artists: string[];
    // Extended fields for JSON-sourced events
    category?: string;
    artistNames?: string[];
}

export interface TicketType {
    id: string;
    name: string;
    price: number;
    available: number;
}

export interface TicketSelection {
    ticketTypeId: string;
    quantity: number;
}

export interface TicketOrderDraft {
    eventId: string;
    items: TicketSelection[];
}

export interface TicketOrder {
    eventId: string;
    items: TicketSelection[];
    purchaserName: string;
    purchaserEmail: string;
    totalAmount: number;
    createdAt: string;
}

export interface StoreItem {
    id: string;
    name: string;
    price: string;
    category: string;
    availability: string;
}

export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    images: string[]; // Array of images
    description?: string;
    category: string;
    isFeatured?: boolean;
    isLimitedEdition?: boolean;
    artistId?: string;
    stock: number;
}

export interface Content {
    id: string;
    title: string;
    type: 'video' | 'documentary' | 'interview' | 'live';
    thumbnail: string;
    duration: number; // Duration in seconds
    description?: string;
    isFeatured?: boolean;
    category: string;
    isExclusive?: boolean;
    artistId?: string;
    publishDate: string;
}

export interface CartItem {
    productId: string;
    quantity: number;
}

export interface NewsItem {
    id: string;
    headline: string;
    content: string;
    category: string;
}

export interface Label {
    id: string;
    name: string;
    logo: string;
    color: string;
    isActive: boolean;
    artists: string[];
}