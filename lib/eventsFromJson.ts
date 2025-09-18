import eventsJson from '../panik_events_database.json';
import { Event, TicketType } from './types';

function mapStatus(status?: string): Event['status'] {
    // For demo purposes, treat unknown/upcoming as on_sale to enable booking
    const s = (status || '').toLowerCase();
    if (s === 'sold_out') return 'sold_out';
    if (s === 'cancelled') return 'cancelled';
    return 'on_sale';
}

function mapCategory(cat?: string, title?: string): 'Concert' | 'Live Stage' {
    const c = (cat || '').toLowerCase();
    const t = (title || '').toLowerCase();
    if (c.includes('concert') || t.includes('concert')) return 'Concert';
    // Nightclub/Club performances are treated as live stages in this demo
    return 'Live Stage';
}

// Deterministic helper from string → integer hash
function hashString(input: string): number {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = ((hash << 5) - hash) + input.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function getNextWeekdayDate(start: Date, weekday: number): Date {
    const result = new Date(start);
    const day = result.getDay();
    const diff = (weekday + 7 - day) % 7 || 7; // strictly next occurrence
    result.setDate(result.getDate() + diff);
    return result;
}

function buildDemoDate(id: string, category: 'Concert' | 'Live Stage', existing?: string): { date: string; time: string } {
    // If a valid date exists, keep it
    if (existing) {
        const d = new Date(existing);
        if (!isNaN(d.getTime())) {
            // Provide a time if missing
            return { date: existing, time: '20:00' };
        }
    }

    const seed = hashString(id);
    if (category === 'Concert') {
        // Pick a date in Oct–Dec 2025
        const month = 9 + (seed % 3); // 9=Oct,10=Nov,11=Dec
        const day = 1 + (seed % 28);
        const date = new Date(2025, month, day, 20, 0, 0);
        return { date: date.toISOString().slice(0, 10), time: '20:00' };
    }

    // Live Stage: choose Saturday or Friday of next week deterministically
    const weekday = seed % 2 === 0 ? 6 : 5; // 6=Sat,5=Fri
    const base = new Date();
    const d = getNextWeekdayDate(base, weekday);
    d.setHours(22, 0, 0, 0);
    return { date: d.toISOString().slice(0, 10), time: '22:00' };
}

function buildDefaultTickets(priceHint?: string): TicketType[] {
    const price = (() => {
        const parsed = priceHint ? parseFloat(priceHint) : NaN;
        if (!isNaN(parsed) && parsed > 0) return Math.round(parsed);
        return 30; // sensible default
    })();
    return [
        { id: 'regular', name: 'Regular', price, available: 100 },
        { id: 'vip', name: 'VIP', price: Math.round(price * 2.2), available: 25 },
    ];
}

export const eventsFromJson: Event[] = (eventsJson as any[]).map((e) => {
    const venue = e.venue || {};
    const ticketInfo = e.ticket_info || {};
    const images: string[] = Array.isArray(e.images) ? e.images : [];
    const computedCategory = mapCategory(e.category, e.title);
    const hasSchedule = typeof e.schedule === 'string' && e.schedule.length > 0;
    const { date, time } = hasSchedule
        ? { date: '', time: '' }
        : buildDemoDate(String(e.event_id || e.id || e.title || ''), computedCategory, e.event_date);

    return {
        id: String(e.event_id || e.id || e.title || Math.random()),
        name: String(e.title || ''),
        title: String(e.title || ''),
        date,
        time,
        schedule: hasSchedule ? String(e.schedule) : undefined,
        venue: String(venue.name || venue.location || ''),
        city: String(venue.city || venue.location || ''),
        description: String(e.description || ''),
        ticketTypes: buildDefaultTickets(ticketInfo.price),
        images: images.length ? images : ['https://picsum.photos/seed/panik/800/600'],
        status: mapStatus(e.status),
        artists: [],
        artistNames: Array.isArray(e.artists) ? e.artists.map(String) : [],
        category: computedCategory,
    } as Event;
});


