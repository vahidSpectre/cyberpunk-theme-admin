// --- TYPE IMPORTS ---
import { GoogleGenAI, Type } from "@google/genai";
import type { Story, GeneratedStoryData } from '../_types/pages/StoriesPage.types';
import type { User } from '../_types/pages/UsersPage.types';
import type { FoodItem } from '../_types/pages/FoodMenuPage.types';
import type { StatCardData, SubSystemHealthData, ThreatLevelData, ActivityEvent, TopAgent } from '../_types/pages/DashboardPage.types';
import type { LinearGaugeData } from '../_types/components/LinearGauge.types';
import type { GaugeData } from '../_types/components/Gauge.types';
import type { DonutSegmentData } from '../_types/components/SystemStatusDonut.types';
import type { AnalyticsData, BarChartItem, GenreDataItem, WaterfallChartItem } from '../_types/pages/AnalyticsPage.types';
import type { SiteConfig, MenuItem } from '../_types/pages/SiteConfigPage.types';
import type { UserLocation } from '../_types/pages/LocationsPage.types';
import type { Product } from '../_types/pages/products/ProductsPage.types';
import type { Category } from '../_types/pages/products/CategoriesPage.types';
import type { SearchResult } from '../_types/components/GlobalSearchBar.types';
import type { Notification } from '../_types/components/Notifications.types';
import type { ServerStatusData, ServerInfo, HardwareInfo, ServerProcess } from '../_types/pages/ServerStatusPage.types';
import type { NetworkStatus, NetworkNode, NetworkEdge, NodeStatus } from '../_types/pages/NetworkPage.types';
import type { FlaggedStory } from '../_types/pages/ModerationPage.types';


// --- MOCK DATA & CONFIG ---
const SIMULATED_DELAY = 500; // ms

const mockStories: Story[] = [
    { id: 'story_1', title: 'Chrome and Rust', author: 'Unit 734', genre: 'Cyberpunk', date: '2099-03-15', coverArtUrl: 'https://placehold.co/128x192/111827/ec4899?text=Chrome+%26+Rust' },
    { id: 'story_2', title: 'Echoes of a Neon God', author: 'A.I. Winters', genre: 'Noir', date: '2099-03-12', coverArtUrl: 'https://placehold.co/128x192/111827/06b6d4?text=Neon+God' },
    { id: 'story_3', title: 'The Last Datastream', author: 'glitch_runner', genre: 'Sci-Fi', date: '2099-03-10', coverArtUrl: 'https://placehold.co/128x192/111827/8b5cf6?text=Datastream' },
    { id: 'story_4', title: 'Sunrise on the Red Market', author: 'Shinji', genre: 'Dystopian', date: '2099-03-05', coverArtUrl: 'https://placehold.co/128x192/111827/ef4444?text=Red+Market' },
    { id: 'story_5', title: 'When the City Sleeps', author: 'A.I. Winters', genre: 'Noir', date: '2099-02-28', coverArtUrl: 'https://placehold.co/128x192/111827/06b6d4?text=City+Sleeps' },
];

let mockUsers: User[] = [
    { id: 'admin_user', username: 'Admin', email: 'admin@cybercorp.io', stories: 99, status: 'Active', location: { lat: 40.7128, lng: -74.0060, city: 'Sector-1 (NYC)', country: 'America' }, avatarUrl: 'https://i.pravatar.cc/64?u=admin_user' },
    { id: 'usr_01H8X2J4K5N6P7R8T9V', username: 'glitch_runner', email: 'glitch@cybercorp.io', stories: 42, status: 'Active', location: { lat: 34.0522, lng: -118.2437, city: 'Neo Los Angeles', country: 'America' }, avatarUrl: 'https://i.pravatar.cc/64?u=glitch_runner' },
    { id: 'usr_01H8X2J4K5N6P7R8TAV', username: 'neon_nomad', email: 'nomad@datanet.com', stories: 12, status: 'Active', location: { lat: 35.6895, lng: 139.6917, city: 'Tokyo-3', country: 'Japan' }, avatarUrl: 'https://i.pravatar.cc/64?u=neon_nomad' },
    { id: 'usr_01H8X2J4K5N6P7R8TBW', username: 'data_wraith', email: 'wraith@matrix.net', stories: 78, status: 'Banned', location: { lat: 51.5074, lng: -0.1278, city: 'London Grid', country: 'UK' }, avatarUrl: 'https://i.pravatar.cc/64?u=data_wraith' },
    { id: 'usr_01H8X2J4K5N6P7R8TCX', username: 'circuit_siren', email: 'siren@omni.tech', stories: 113, status: 'Active', location: { lat: 34.0522, lng: -118.2437, city: 'Neo Los Angeles', country: 'America' }, avatarUrl: 'https://i.pravatar.cc/64?u=circuit_siren' },
    { id: 'usr_01H8X2J4K5N6P7R8TDY', username: 'tech_heretic', email: 'heretic@rogue.sys', stories: 5, status: 'Active', location: { lat: 48.8566, lng: 2.3522, city: 'Paris Prime', country: 'France' }, avatarUrl: 'https://i.pravatar.cc/64?u=tech_heretic' },
    { id: 'usr_01H8X2J4K5N6P7R8TEZ', username: 'shadow_hacker', email: 'shadow@darkweb.local', stories: 201, status: 'Banned', location: { lat: 31.2304, lng: 121.4737, city: 'Shanghai Sprawl', country: 'China' }, avatarUrl: 'https://i.pravatar.cc/64?u=shadow_hacker' },
];

const mockFoodItems: FoodItem[] = [
    { id: 'food_1', name: 'Synth-Steak', category: 'Main', price: 75, description: 'Lab-grown protein, seasoned with Martian spices.', available: true, imageUrl: 'https://placehold.co/128x128/ec4899/111827?text=SynthSteak' },
    { id: 'food_2', name: 'Nutri-Paste Pouch', category: 'Main', price: 25, description: 'All your daily nutrients in one convenient, grey pouch.', available: true, imageUrl: 'https://placehold.co/128x128/06b6d4/111827?text=NutriPaste' },
    { id: 'food_3', name: 'Glow-Fries', category: 'Side', price: 20, description: 'Bioluminescent potato strips. They double as a light source.', available: true, imageUrl: 'https://placehold.co/128x128/8b5cf6/111827?text=GlowFries' },
    { id: 'food_4', name: 'Chromed-out Cocktail', category: 'Beverage', price: 35, description: 'A bubbling concoction that may or may not give you a system error.', available: false, imageUrl: 'https://placehold.co/128x128/f59e0b/111827?text=Cocktail' },
    { id: 'food_5', name: 'Data-Chip Sundae', category: 'Dessert', price: 40, description: 'Vanilla ice cream with edible microchip sprinkles.', available: true, imageUrl: 'https://placehold.co/128x128/10b981/111827?text=Sundae' },
];

const mockProducts: Product[] = [
    { id: 'prod_1', name: 'Kiroshi Optics Mk.3', category: 'Cyberware', price: 1200, stock: 15, status: 'In Stock', imageUrl: 'https://placehold.co/128x128/06b6d4/111827?text=Optics' },
    { id: 'prod_2', name: 'Gorilla Arms', category: 'Cyberware', price: 2500, stock: 5, status: 'Low Stock', imageUrl: 'https://placehold.co/128x128/ec4899/111827?text=Arms' },
    { id: 'prod_3', name: 'Zetatech Sandevistan', category: 'Cyberware', price: 3500, stock: 0, status: 'Out of Stock', imageUrl: 'https://placehold.co/128x128/f59e0b/111827?text=Sandy' },
    { id: 'prod_4', name: 'Militech "M-10AF Lexington"', category: 'Weaponry', price: 800, stock: 50, status: 'In Stock', imageUrl: 'https://placehold.co/128x128/8b5cf6/111827?text=Pistol' },
    { id: 'prod_5', name: 'Trauma Team Responder', category: 'Service', price: 10000, stock: 99, status: 'In Stock', imageUrl: 'https://placehold.co/128x128/ef4444/111827?text=Trauma' },
];

const mockCategories: Category[] = [
    { id: 'cat_1', name: 'Cyberware', description: 'Augmentations and body modifications.', productCount: 3 },
    { id: 'cat_2', name: 'Weaponry', description: 'Firearms, melee, and explosives.', productCount: 1 },
    { id: 'cat_3', name: 'Apparel', description: 'Fashionable and functional clothing.', productCount: 0 },
    { id: 'cat_4', name: 'Service', description: 'Subscription-based services.', productCount: 1 },
];

const mockStats: StatCardData[] = [
    { title: 'Active Users', value: '1,428', change: '+5.2% last cycle', isPositive: true },
    { title: 'Stories Generated', value: '8,721', change: '+12.8% last cycle', isPositive: true },
    { title: 'System Uptime', value: '99.98%', change: '-0.01% last cycle', isPositive: false },
    { title: 'Revenue (cycle)', value: '112.4k kreds', change: '+8.1% last cycle', isPositive: true },
    { title: 'API Calls', value: '3.1M', change: '+21% last cycle', isPositive: true },
    { title: 'Threats Neutralized', value: '117', change: 'All clear', isPositive: true },
    { title: 'Data Throughput', value: '1.2 PB/s', change: '+3% last cycle', isPositive: true },
    { title: 'Active Connections', value: '4,815', change: '-1.5% last cycle', isPositive: false },
];
const mockResources: LinearGaugeData[] = [
    { label: 'CPU Load', value: 72, color: '#ec4899' },
    { label: 'Memory Usage', value: 58, color: '#06b6d4' },
    { label: 'Network Bandwidth', value: 85, color: '#8b5cf6' },
    { label: 'Data I/O', value: 41, color: '#f59e0b' },
];
const mockCoreSystems: GaugeData[] = [
    { label: 'Auth Core', value: 98, color: '#06b6d4' },
    { label: 'Story AI', value: 82, color: '#ec4899' },
];
const mockSubSystemHealth: SubSystemHealthData[] = [
    { label: 'User Registry', value: 99.8 },
    { label: 'Payment Gateway', value: 97.2 },
    { label: 'Content Delivery', value: 92.5 },
    { label: 'Analytics Engine', value: 100.0 },
    { label: 'Moderation AI', value: 88.1 },
];
const mockSystemStatus: DonutSegmentData[] = [
    { label: 'Active Processes', value: 45, color: '#06b6d4' },
    { label: 'Queued Jobs', value: 15, color: '#ec4899' },
    { label: 'Idle Workers', value: 35, color: '#374151' },
    { label: 'Error States', value: 5, color: '#ef4444' },
];

const mockAnalyticsData: AnalyticsData = {
    storyGrowth: [
        { label: 'Oct', value: 1200 }, { label: 'Nov', value: 1500 }, { label: 'Dec', value: 1300 },
        { label: 'Jan', value: 1800 }, { label: 'Feb', value: 2200 }, { label: 'Mar', value: 2500 },
    ],
    topGenres: [
        { name: 'Cyberpunk', value: 45, color: '#ec4899' }, { name: 'Noir', value: 25, color: '#8b5cf6' },
        { name: 'Dystopian', value: 15, color: '#f59e0b' }, { name: 'Sci-Fi', value: 10, color: '#06b6d4' },
        { name: 'Other', value: 5, color: '#6b7280' },
    ],
    netRevenue: [
        { label: 'Gross Revenue', value: 150000, type: 'increase' },
        { label: 'Server Costs', value: -25000, type: 'decrease' },
        { label: 'Team Salaries', value: -60000, type: 'decrease' },
        { label: 'Marketing', value: -15000, type: 'decrease' },
        { label: 'Net Profit', value: 50000, type: 'total' },
    ],
};

const mockSiteConfig: SiteConfig = {
    siteTitle: 'CyberCorp Story Engine',
    siteDescription: 'The premier platform for AI-driven narrative creation in the neon-drenched future.',
    faviconUrl: 'https://placehold.co/32x32/06b6d4/FFFFFF/png?text=CC',
    logoUrl: 'https://placehold.co/200x64/FFFFFF/000000/png?text=CyberCorp+Admin',
    contactEmail: 'contact@cybercorp.io',
    twitterUrl: 'https://x.com/cybercorp',
    facebookUrl: 'https://facebook.com/cybercorp',
    instagramUrl: 'https://instagram.com/cybercorp',
    copyrightText: '© 2099 CyberCorp. All rights reserved in this sector.',
    headerLayout: 'standard',
    headerCtaText: 'Generate Story',
    headerCtaLink: '/stories/new',
    stickyHeader: true,
    menuItems: [
        { name: 'Stories', subItems: [{ name: 'Browse', link: '/stories' }, { name: 'Featured', link: '/stories/featured' }] },
        { name: 'About', subItems: [{ name: 'Our Mission', link: '/about' }, { name: 'The AI', link: '/about/ai' }] },
        { name: 'Community', subItems: [{ name: 'Forums', link: '/community/forums' }, { name: 'Leaderboards', link: '/community/leaderboards' }] },
    ],
};

const mockNotifications: Notification[] = [
    { id: 'notif_1', type: 'info', message: 'New user "cyber_ronin" has registered.', timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(), read: false },
    { id: 'notif_2', type: 'warning', message: 'API response time is currently elevated. Avg: 1200ms.', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), read: false },
    { id: 'notif_3', type: 'info', message: 'Story "Chrome and Rust" reached 1,000 views.', timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), read: true },
    { id: 'notif_4', type: 'warning', message: 'Product "Gorilla Arms" is low on stock (5 remaining).', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), read: false },
    { id: 'notif_5', type: 'info', 'message': 'System update v2.99.2 successfully deployed.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), read: true },
];

const mockThreatLevel: ThreatLevelData = {
    level: 'NOMINAL',
    details: 'All systems operational. No active threats detected.'
};

const mockActivity: ActivityEvent[] = [
    { id: 'act_1', type: 'security', message: 'Firewall blocked intrusion attempt from IP 203.0.113.75.', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() },
    { id: 'act_2', type: 'deployment', message: 'Pushed update v2.99.3 to production servers.', timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString() },
    { id: 'act_3', type: 'milestone', message: 'User "circuit_siren" generated their 100th story.', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
    { id: 'act_4', type: 'system', message: 'Database backup completed successfully.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() },
    { id: 'act_5', type: 'security', message: 'Unusual login pattern detected for user "data_wraith".', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() },
];

const mockTopAgents: TopAgent[] = [
    { id: 'usr_01H8X2J4K5N6P7R8TEZ', username: 'shadow_hacker', avatarUrl: 'https://i.pravatar.cc/64?u=shadow_hacker', metric: 201, metricLabel: 'Stories' },
    { id: 'usr_01H8X2J4K5N6P7R8TCX', username: 'circuit_siren', avatarUrl: 'https://i.pravatar.cc/64?u=circuit_siren', metric: 113, metricLabel: 'Stories' },
    { id: 'usr_01H8X2J4K5N6P7R8TBW', username: 'data_wraith', avatarUrl: 'https://i.pravatar.cc/64?u=data_wraith', metric: 78, metricLabel: 'Stories' },
];

const mockServerStatus: ServerStatusData = {
    serverInfo: {
        name: 'CYBERCORP-PROD-AEGIS-07',
        ip: '203.0.113.7',
        location: 'Neo-Tokyo Datacenter',
        kernel: '5.15.0-78-generic-v9',
        platform: 'Ubuntu 22.04.2 LTS',
        uptime: 12345678, // in seconds
    },
    hardwareInfo: [
        { component: 'CPU', detail: 'Zaibatsu Neuro-Link 16-Core @ 5.8GHz' },
        { component: 'GPU', detail: 'NVIDIA RTX 9090 Super-OC' },
        { component: 'RAM', detail: '128GB DDR6 Quantum-Entangled' },
        { component: 'Storage', detail: '2x 4TB NVMe Crystal Drives (RAID 0)' },
    ],
    processes: [
        { pid: 1, user: 'root', cpu: 0.1, mem: 0.5, command: '/sbin/init' },
        { pid: 734, user: 'story_ai', cpu: 65.2, mem: 22.1, command: './neural_narrator_v3 --core=MAX' },
        { pid: 801, user: 'net_daemon', cpu: 2.5, mem: 1.8, command: '/usr/sbin/networkd --defrag' },
        { pid: 955, user: 'auth_core', cpu: 5.7, mem: 4.3, command: 'auth_service --secure' },
        { pid: 1123, user: 'www-data', cpu: 1.1, mem: 2.9, command: 'apache2 -k start' },
        { pid: 1452, user: 'admin', cpu: 0.8, mem: 1.1, command: 'sshd: admin@pts/0' },
        { pid: 2109, user: 'sys_monitor', cpu: 3.1, mem: 0.9, command: 'glances --webserver' },
    ],
    cpuUsage: 78.4,
    memUsage: 35.8,
    diskUsage: 62.1,
    networkIn: 12843, // kbps
    networkOut: 34891, // kbps
    processCount: 152,
};

const mockNetworkStatus: NetworkStatus = {
    nodes: [
        { id: 'mainframe', label: 'Mainframe', status: 'NOMINAL', position: { x: 50, y: 50 }, stats: { load: 45, latency: 5, traffic: 1500 } },
        { id: 'auth-core', label: 'Auth Core', status: 'NOMINAL', position: { x: 85, y: 50 }, stats: { load: 25, latency: 12, traffic: 300 } },
        { id: 'story-ai', label: 'Story AI', status: 'NOMINAL', position: { x: 67.5, y: 80.3 }, stats: { load: 78, latency: 150, traffic: 800 } },
        { id: 'user-registry', label: 'User Registry', status: 'NOMINAL', position: { x: 32.5, y: 80.3 }, stats: { load: 55, latency: 8, traffic: 550 } },
        { id: 'cdn', label: 'CDN', status: 'NOMINAL', position: { x: 15, y: 50 }, stats: { load: 30, latency: 2, traffic: 2500 } },
        { id: 'payment-gateway', label: 'Payment GW', status: 'WARNING', position: { x: 32.5, y: 19.7 }, stats: { load: 15, latency: 45, traffic: 150 } },
        { id: 'external-net', label: 'WAN', status: 'NOMINAL', position: { x: 67.5, y: 19.7 }, stats: { load: 90, latency: 80, traffic: 5000 } },
    ],
    edges: [
        { source: 'mainframe', target: 'auth-core' },
        { source: 'mainframe', target: 'story-ai' },
        { source: 'mainframe', target: 'user-registry' },
        { source: 'mainframe', target: 'cdn' },
        { source: 'mainframe', target: 'payment-gateway' },
        { source: 'mainframe', target: 'external-net' },
        { source: 'auth-core', target: 'user-registry' },
        { source: 'story-ai', target: 'cdn' },
        { source: 'payment-gateway', target: 'user-registry' },
    ],
};

const mockFlaggedStories: FlaggedStory[] = [
    {
        id: 'story_3',
        title: 'The Last Datastream',
        author: 'glitch_runner',
        authorId: 'usr_01H8X2J4K5N6P7R8T9V',
        genre: 'Sci-Fi',
        date: '2099-03-10',
        content: 'The city screamed. Not a sound of voice, but of data. Corrupted data packets cascaded through the net, a digital plague. He saw the code behind the curtain, a grotesque tapestry of violent subroutines designed to overwrite consciousness. The market was flooded with wetware that would turn a person into a screaming puppet, their minds hollowed out for a few kreds. He had to burn it all down. Burn the whole damn net to the ground.',
        flagReason: 'Violent Content',
        flaggedSnippet: '...a grotesque tapestry of violent subroutines designed to overwrite consciousness... burn the whole damn net to the ground.',
    },
    {
        id: 'story_4',
        title: 'Sunrise on the Red Market',
        author: 'tech_heretic',
        authorId: 'usr_01H8X2J4K5N6P7R8TDY',
        genre: 'Dystopian',
        date: '2099-03-05',
        content: 'They called them the "synthetics", but they were just slaves with chrome skin. Less than human, the posters screamed. The organic purists rallied in the plaza, their chants echoing off the sterile walls of the mega-towers. "Organics first! No more synth labor!" It was easy to hate what you didn\'t understand. Easier still to blame them for your own pathetic, jobless existence.',
        flagReason: 'Hate Speech',
        flaggedSnippet: '...They called them the "synthetics", but they were just slaves with chrome skin. Less than human, the posters screamed.',
    },
    {
        id: 'story_x',
        title: 'kreds kreds free kreds $$$',
        author: 'shadow_hacker',
        authorId: 'usr_01H8X2J4K5N6P7R8TEZ',
        genre: 'Fantasy',
        date: '2099-03-14',
        content: 'CLICK HERE for FREE KREDS!!! Best Kreds generator 2099 no survey no human verification. Just enter your agent ID and get rich. www.totally-legit-kreds.scam',
        flagReason: 'Spam/Gibberish',
        flaggedSnippet: 'CLICK HERE for FREE KREDS!!! ... www.totally-legit-kreds.scam',
    },
];


const API_BASE_URL = '/api';
interface ApiFetchOptions extends Omit<RequestInit, 'body'> { body?: any; }
async function apiFetch<T>(endpoint: string, options: ApiFetchOptions = {}): Promise<T> {
    const { method = 'GET', headers, body } = options;
    const config: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
    };
    if (body) { config.body = JSON.stringify(body); }
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'An unknown API error occurred' }));
            throw new Error(errorData.message || `Request failed with status ${response.status}`);
        }
        if (response.status === 204) { return null as T; }
        return response.json();
    } catch (error) {
        console.error('Network or fetch error:', error);
        throw error;
    }
}


// --- STORIES API ---
export const getStories = (): Promise<Story[]> => new Promise(res => setTimeout(() => res(mockStories), SIMULATED_DELAY));
export const getStory = (id: string): Promise<Story> => new Promise(res => setTimeout(() => res(mockStories.find(s => s.id === id)!), SIMULATED_DELAY));
export const createStory = (storyData: Omit<Story, 'id' | 'date'>): Promise<Story> => apiFetch('/stories', { method: 'POST', body: storyData });
export const updateStory = (id: string, storyData: Partial<Story>): Promise<Story> => apiFetch(`/stories/${id}`, { method: 'PUT', body: storyData });
export const deleteStory = (id: string): Promise<void> => apiFetch(`/stories/${id}`, { method: 'DELETE' });

export const generateStory = async (prompt: string, genre: string): Promise<GeneratedStoryData> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const systemInstruction = `You are a master storyteller. Your task is to write a compelling short story in the "${genre}" genre, based on a user's prompt. The story should be between 300 and 500 words. Your output must be a single JSON object containing a creative "title" for the story and the "content" of the story itself.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `User Prompt: "${prompt}"`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { 
                            type: Type.STRING,
                            description: "A creative and fitting title for the story."
                        },
                        content: {
                            type: Type.STRING,
                            description: "The full text of the short story."
                        }
                    },
                    required: ['title', 'content']
                }
            }
        });
        
        const text = response.text;
        if (!text) {
            throw new Error("API returned an empty response.");
        }
        
        const parsedResponse: GeneratedStoryData = JSON.parse(text);
        return parsedResponse;
        
    } catch (error) {
        console.error("Error generating story with Gemini:", error);
        // Fallback to a mock error response to keep the app functional
        return {
            title: `Error: Narrative Corruption`,
            content: `The connection to the story core has been disrupted. Unable to compile narrative from prompt: "${prompt}". Please check system logs and try again.\n\n[ERROR CODE: G-AI-77B-FAIL]\n[System Diagnostic: ${error instanceof Error ? error.message : String(error)}]`
        };
    }
};

export const generateCoverArt = async (title: string, genre: string, content: string): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const shortContent = content.substring(0, 200); // Use first 200 chars for context
        const prompt = `Epic book cover art for a ${genre} story titled "${title}". A scene depicting: ${shortContent}. Cinematic, detailed, digital illustration, dramatic lighting.`;

        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '3:4', // Portrait for book covers
            },
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("API did not return any images.");
        }

        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;

    } catch (error) {
        console.error("Error generating cover art with Gemini:", error);
        throw new Error(`Failed to generate cover art. ${error instanceof Error ? error.message : String(error)}`);
    }
};


// --- USERS API ---
export const getUsers = (): Promise<User[]> => new Promise(res => setTimeout(() => res(mockUsers), SIMULATED_DELAY));
export const getUser = (id: string): Promise<User> => new Promise(res => setTimeout(() => res(mockUsers.find(u => u.id === id)!), SIMULATED_DELAY));
export const updateUser = (id: string, userData: Partial<User>): Promise<User> => apiFetch(`/users/${id}`, { method: 'PUT', body: userData });
export const deleteUser = (id: string): Promise<void> => apiFetch(`/users/${id}`, { method: 'DELETE' });
export const banUser = (id: string): Promise<User> => updateUser(id, { status: 'Banned' });
export const unbanUser = (id: string): Promise<User> => updateUser(id, { status: 'Active' });

// --- ADMIN PROFILE API ---
export const getAdminProfile = (): Promise<User> => {
    return new Promise((res, rej) => {
        setTimeout(() => {
            const admin = mockUsers.find(u => u.id === 'admin_user');
            if (admin) {
                res(admin);
            } else {
                rej(new Error("Admin profile not found."));
            }
        }, SIMULATED_DELAY);
    });
};

export const updateAdminProfile = (profileData: Partial<User>): Promise<User> => {
    return new Promise((res, rej) => {
        setTimeout(() => {
            let updatedAdmin: User | null = null;
            mockUsers = mockUsers.map(user => {
                if (user.id === 'admin_user') {
                    updatedAdmin = { ...user, ...profileData };
                    return updatedAdmin;
                }
                return user;
            });
            if (updatedAdmin) {
                res(updatedAdmin);
            } else {
                rej(new Error("Failed to update admin profile."));
            }
        }, SIMULATED_DELAY);
    });
};


// --- FOOD MENU API ---
export const getFoodMenu = (): Promise<FoodItem[]> => new Promise(res => setTimeout(() => res(mockFoodItems), SIMULATED_DELAY));
export const createFoodItem = (itemData: Omit<FoodItem, 'id'>): Promise<FoodItem> => apiFetch('/food-menu', { method: 'POST', body: itemData });
export const updateFoodItem = (id: string, itemData: Partial<FoodItem>): Promise<FoodItem> => apiFetch(`/food-menu/${id}`, { method: 'PUT', body: itemData });
export const deleteFoodItem = (id: string): Promise<void> => apiFetch(`/food-menu/${id}`, { method: 'DELETE' });


// --- PRODUCTS API ---
export const getProducts = (): Promise<Product[]> => new Promise(res => setTimeout(() => res(mockProducts), SIMULATED_DELAY));
export const createProduct = (itemData: Omit<Product, 'id' | 'status'>): Promise<Product> => apiFetch('/products', { method: 'POST', body: itemData });
export const updateProduct = (id: string, itemData: Partial<Product>): Promise<Product> => apiFetch(`/products/${id}`, { method: 'PUT', body: itemData });
export const deleteProduct = (id: string): Promise<void> => apiFetch(`/products/${id}`, { method: 'DELETE' });

// --- CATEGORIES API ---
export const getCategories = (): Promise<Category[]> => new Promise(res => setTimeout(() => res(mockCategories), SIMULATED_DELAY));
export const createCategory = (itemData: Omit<Category, 'id' | 'productCount'>): Promise<Category> => apiFetch('/categories', { method: 'POST', body: itemData });


// --- DASHBOARD API ---
export const getDashboardStats = (): Promise<StatCardData[]> => new Promise(res => setTimeout(() => res(mockStats), 300));
export const getResourceUtilization = (): Promise<LinearGaugeData[]> => new Promise(res => setTimeout(() => res(mockResources), 400));
export const getCoreSystems = (): Promise<GaugeData[]> => new Promise(res => setTimeout(() => res(mockCoreSystems), 500));
export const getSubSystemHealth = (): Promise<SubSystemHealthData[]> => new Promise(res => setTimeout(() => res(mockSubSystemHealth), 600));
export const getSystemStatus = (): Promise<DonutSegmentData[]> => new Promise(res => setTimeout(() => res(mockSystemStatus), 700));
export const getThreatLevel = (): Promise<ThreatLevelData> => new Promise(res => setTimeout(() => res(mockThreatLevel), 350));
export const getRecentActivity = (): Promise<ActivityEvent[]> => new Promise(res => setTimeout(() => res(mockActivity), 800));
export const getTopAgents = (): Promise<TopAgent[]> => new Promise(res => setTimeout(() => res(mockTopAgents), 550));


// --- ANALYTICS API ---
export const getAnalyticsData = (): Promise<AnalyticsData> => new Promise(res => setTimeout(() => res(mockAnalyticsData), SIMULATED_DELAY));

// --- NETWORK API ---
let currentNetworkStatus = mockNetworkStatus;
export const getNetworkStatus = (): Promise<NetworkStatus> => {
    return new Promise(res => {
        // Simulate live data by randomly changing status and stats
        const updatedNodes = currentNetworkStatus.nodes.map(node => {
            const newStats = {
                load: Math.min(100, Math.max(0, node.stats.load + (Math.random() - 0.5) * 5)),
                latency: Math.max(1, node.stats.latency + (Math.random() - 0.5) * 4),
                traffic: Math.max(10, node.stats.traffic + (Math.random() - 0.5) * 100),
            };

            let newStatus: NodeStatus = 'NOMINAL';
            if (newStats.load > 90 || newStats.latency > 100) {
                newStatus = 'ERROR';
            } else if (newStats.load > 70 || newStats.latency > 50) {
                newStatus = 'WARNING';
            }
            // Small chance for a random flicker to another state
            if (Math.random() < 0.02) {
                const statuses: NodeStatus[] = ['NOMINAL', 'WARNING', 'ERROR'];
                newStatus = statuses[Math.floor(Math.random() * statuses.length)];
            }

            return {
                ...node,
                stats: {
                    load: parseFloat(newStats.load.toFixed(1)),
                    latency: parseFloat(newStats.latency.toFixed(1)),
                    traffic: parseFloat(newStats.traffic.toFixed(0)),
                },
                status: node.id === 'mainframe' ? 'NOMINAL' : newStatus, // Keep mainframe stable
            };
        });

        currentNetworkStatus.nodes = updatedNodes;

        setTimeout(() => res({ ...currentNetworkStatus, nodes: updatedNodes }), 200);
    });
};


// --- SITE CONFIG API ---
export const getSiteConfig = (): Promise<SiteConfig> => new Promise(res => setTimeout(() => res(mockSiteConfig), SIMULATED_DELAY));
export const updateSiteConfig = (configData: Partial<SiteConfig>): Promise<SiteConfig> => apiFetch('/site-config', { method: 'POST', body: configData });

// --- SERVER STATUS API ---
let uptimeCounter = mockServerStatus.serverInfo.uptime;
export const getServerStatus = (): Promise<ServerStatusData> => new Promise(res => {
    uptimeCounter++;
    const dynamicData = {
        ...mockServerStatus,
        cpuUsage: 60 + Math.random() * 25,
        memUsage: 30 + Math.random() * 10,
        networkIn: 10000 + Math.random() * 5000,
        networkOut: 30000 + Math.random() * 10000,
        serverInfo: {
            ...mockServerStatus.serverInfo,
            uptime: uptimeCounter
        },
        processes: mockServerStatus.processes.map(p => ({
            ...p,
            cpu: p.pid === 734 ? 50 + Math.random() * 25 : Math.random() * 5, // make story_ai more active
        }))
    };
    setTimeout(() => res(dynamicData), SIMULATED_DELAY);
});


// --- GLOBAL SEARCH & NOTIFICATIONS API ---
export const globalSearch = (query: string): Promise<SearchResult> => {
    return new Promise(res => {
        const lowerCaseQuery = query.toLowerCase();
        if (!lowerCaseQuery) {
            return res({ users: [], stories: [], products: [] });
        }

        const users = mockUsers
            .filter(u => u.username.toLowerCase().includes(lowerCaseQuery) || u.email.toLowerCase().includes(lowerCaseQuery))
            .map(u => ({ id: u.id, title: u.username, description: u.email, link: `/users/${u.id}` }));

        const stories = mockStories
            .filter(s => s.title.toLowerCase().includes(lowerCaseQuery) || s.author.toLowerCase().includes(lowerCaseQuery))
            .map(s => ({ id: s.id, title: s.title, description: `by ${s.author}`, link: `/stories/${s.id}` }));

        const products = mockProducts
            .filter(p => p.name.toLowerCase().includes(lowerCaseQuery))
            .map(p => ({ id: p.id, title: p.name, description: `Category: ${p.category}`, link: `/products/${p.id}` }));

        setTimeout(() => res({ users, stories, products }), 300);
    });
};

export const getNotifications = (): Promise<Notification[]> => new Promise(res => setTimeout(() => res(mockNotifications), SIMULATED_DELAY));

// --- MODERATION API ---
export const getFlaggedStories = (): Promise<FlaggedStory[]> => new Promise(res => setTimeout(() => res(mockFlaggedStories), SIMULATED_DELAY));


// --- TYPE EXPORTS ---
export type { Story, User, FoodItem, StatCardData, LinearGaugeData, GaugeData, DonutSegmentData, AnalyticsData, BarChartItem, GenreDataItem, SiteConfig, MenuItem, SubSystemHealthData, WaterfallChartItem, UserLocation, Product, Category, GeneratedStoryData, SearchResult, Notification, ThreatLevelData, ActivityEvent, TopAgent, ServerStatusData, ServerInfo, HardwareInfo, ServerProcess, NetworkStatus, NetworkNode, NetworkEdge, NodeStatus, FlaggedStory };