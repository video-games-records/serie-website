// config/series.ts
import type { Serie } from '~/types/serie'

export const SERIES = {
    FORZA: 1,
    MARIO_KART: 2,
    SUPER_SMASH_BROS: 3,
    TRACKMANIA: 7,
    TRIALS: 12,
    MARIO_SONIC_OLYMPIC: 16,
    GRAN_TURISMO: 22,
    BURNOUT: 36,
}

export const SERIES_CONFIG: Record<string, Serie> = {
    'forza': {
        id: 1,
        name: 'Forza',
        subdomain: 'forza',
        theme: 'forza',
        primaryColor: '#1B4620',
        secondaryColor: '#FFD700',
        accentColor: '#000000',
        umamiId: 'd8e8e0dc-4b81-42e8-acdf-f0e2ecd8dd43',
    },
    'mario-kart': {
        id: 2,
        name: 'Mario Kart',
        subdomain: 'mario-kart',
        theme: 'mario-kart',
        primaryColor: '#E60012',
        secondaryColor: '#FFCC00',
        accentColor: '#1F1F1F',
        umamiId: 'cf88a5ce-8fd8-4fb0-93ae-c5dea638a8ce',
    },
    'super-smash-bros': {
        id: 3,
        name: 'Super Smash Bros',
        subdomain: 'super-smash-bros',
        theme: 'super-smash-bros',
        primaryColor: '#FF6B00',
        secondaryColor: '#0066FF',
        accentColor: '#FFD700',
        umamiId: '41b8e881-71d0-410d-9b38-ddd988572673',
    },
    'trackmania': {
        id: 7,
        name: 'TrackMania',
        subdomain: 'trackmania',
        theme: 'trackmania',
        primaryColor: '#FF4500',
        secondaryColor: '#32CD32',
        accentColor: '#FFFFFF',
        umamiId: '98afcc43-2d59-445d-b2cc-68f322e0a467',
    },
    'trials': {
        id: 12,
        name: 'Trials',
        subdomain: 'trials',
        theme: 'trials',
        primaryColor: '#8B0000',
        secondaryColor: '#FF4500',
        accentColor: '#FFD700',
        umamiId: 'a41bcfb9-ee9f-4685-b2d0-e2d8406529bb',
    },
    'mario-sonic-olympic': {
        id: 16,
        name: 'Mario & Sonic at the Olympic Games',
        subdomain: 'mario-sonic-olympic',
        theme: 'mario-sonic-olympic',
        primaryColor: '#0080FF',
        secondaryColor: '#FFD700',
        accentColor: '#FF1493',
        umamiId: 'efaa5be1-747c-4724-9560-ff74fed06044',
        links: [
            {
                name: 'Discord Community',
                type: 'discord',
                url: 'https://discord.gg/pXJca8TrnT'
            }
        ],
    },
    'gran-turismo': {
        id: 22,
        name: 'Gran Turismo',
        subdomain: 'gran-turismo',
        theme: 'gran-turismo',
        primaryColor: '#1E3A8A',
        secondaryColor: '#DC2626',
        accentColor: '#F59E0B',
        umamiId: '9b5baf8a-49a0-40a4-b692-30e1277561fd',
    },
    'burnout': {
        id: 36,
        name: 'Burnout',
        subdomain: 'burnout',
        theme: 'burnout',
        primaryColor: '#FF6600',
        secondaryColor: '#000000',
        accentColor: '#FFFF00',
        umamiId: '38258d91-e09e-4b07-9c32-8c9ea61ce2ad',
        links: [
            {
                name: 'Discord Community',
                type: 'discord',
                url: 'https://discord.com/invite/r6z82wBkYd'
            },
            {
                name: 'World Crash Rankings',
                type: 'website',
                url: 'https://www.crashmoderankings.com/'
            }
        ],
    },
}

export function getSerieFromHostname(host: string): Serie | null {
    const subdomain = host.split('.')[0] ?? ''
    return SERIES_CONFIG[subdomain] || SERIES_CONFIG['mario-kart'] || null
}
