import { create } from 'zustand';

export interface Trip {
    id: string;
    destination: string;
    startDate: string;
    endDate: string;
    status: 'upcoming' | 'completed' | 'planning';
    totalCost: number;
    image?: string;
    bookings: {
        type: 'flight' | 'hotel' | 'car' | 'activity';
        details: string;
        status: 'confirmed' | 'pending' | 'completed';
        cost?: number;
    }[];
}

export interface User {
    name: string;
    email: string;
    avatar?: string;
}

interface AppState {
    user: User | null;
    trips: Trip[];
    isLoading: boolean;

    // Actions
    login: (user: User) => void;
    logout: () => void;
    addTrip: (trip: Trip) => void;
    removeTrip: (id: string) => void;
    updateTripStatus: (id: string, status: Trip['status']) => void;
}

// Mock Initial Data
const INITIAL_TRIPS: Trip[] = [
    {
        id: '1',
        destination: "Tokyo, Japan",
        startDate: "2024-07-15",
        endDate: "2024-07-22",
        status: "upcoming",
        totalCost: 3500,
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop",
        bookings: [
            { type: "flight", details: "SFO → NRT", status: "confirmed", cost: 1200 },
            { type: "hotel", details: "Grand Tokyo Hotel", status: "confirmed", cost: 2000 },
            { type: "activity", details: "Tokyo City Tour", status: "pending", cost: 300 }
        ]
    },
    {
        id: '2',
        destination: "Paris, France",
        startDate: "2024-05-10",
        endDate: "2024-05-17",
        status: "completed",
        totalCost: 2800,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop",
        bookings: [
            { type: "flight", details: "LAX → CDG", status: "completed", cost: 1000 },
            { type: "hotel", details: "Hotel Le Marais", status: "completed", cost: 1800 }
        ]
    },
    {
        id: '3',
        destination: "New York, USA",
        startDate: "2024-08-05",
        endDate: "2024-08-10",
        status: "planning",
        totalCost: 1200,
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop",
        bookings: [
            { type: "flight", details: "LAX → JFK", status: "pending", cost: 400 }
        ]
    }
];

export const useAppStore = create<AppState>((set) => ({
    user: {
        name: "John Doe",
        email: "john@example.com"
    },
    trips: INITIAL_TRIPS,
    isLoading: false,

    login: (user) => set({ user }),
    logout: () => set({ user: null }),

    addTrip: (trip) => set((state) => ({
        trips: [...state.trips, trip]
    })),

    removeTrip: (id) => set((state) => ({
        trips: state.trips.filter(t => t.id !== id)
    })),

    updateTripStatus: (id, status) => set((state) => ({
        trips: state.trips.map(t => t.id === id ? { ...t, status } : t)
    })),
}));
