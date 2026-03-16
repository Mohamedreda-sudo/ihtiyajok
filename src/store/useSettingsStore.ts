import { create } from 'zustand';
import { db } from '@/utils/firebase/client';
import { 
    doc, 
    getDoc, 
    setDoc, 
    onSnapshot 
} from 'firebase/firestore';

interface Settings {
    whatsappNumber: string;
    shippingTanger: number;
    shippingNational: number;
}

interface SettingsStore {
    settings: Settings;
    loading: boolean;
    fetchSettings: () => Promise<void>;
    updateSettings: (updates: Partial<Settings>) => Promise<void>;
}

const DEFAULT_SETTINGS: Settings = {
    whatsappNumber: '212771099404',
    shippingTanger: 30,
    shippingNational: 50
};

export const useSettingsStore = create<SettingsStore>()((set, get) => ({
    settings: DEFAULT_SETTINGS,
    loading: false,

    fetchSettings: async () => {
        set({ loading: true });
        try {
            const docRef = doc(db, 'settings', 'global');
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                set({ settings: docSnap.data() as Settings });
            } else {
                // Initialize if doesn't exist
                await setDoc(docRef, DEFAULT_SETTINGS);
                set({ settings: DEFAULT_SETTINGS });
            }
        } catch (err) {
            console.error('Failed to fetch settings:', err);
        } finally {
            set({ loading: false });
        }
    },

    updateSettings: async (updates) => {
        try {
            const newSettings = { ...get().settings, ...updates };
            const docRef = doc(db, 'settings', 'global');
            await setDoc(docRef, newSettings);
            set({ settings: newSettings });
        } catch (err) {
            console.error('Failed to update settings:', err);
        }
    }
}));
