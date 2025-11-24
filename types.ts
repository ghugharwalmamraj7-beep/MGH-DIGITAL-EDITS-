export interface Template {
    id: number;
    title: string;
    img: string;
}

export enum OrderType {
    PremiumPack = 'Premium Pack',
    Subscription = 'Subscription',
    InstagramFollowers = 'Instagram Followers',
    YouTubeSubscribers = 'YouTube Subscribers'
}

export enum Plan {
    Basic = 'Basic',
    Pro = 'Pro',
}

export interface Order {
    id: string;
    email?: string;
    orderType: OrderType;
    amount: number;
    details: string;
    upi_vpa: string;
    timestamp: string;
    status: 'Awaiting Payment' | 'Processing' | 'Completed';
    drive_links?: string[];
    txnId?: string;
    userId: string | null;
    profileLink?: string;
    quantity?: number;
    customerName?: string;
    notes?: string;
    discountCode?: string;
    discountAmount?: number;
}

export interface User {
    uid: string;
    email: string;
}