import { CONFIG } from '../constants';

export interface User {
    email: string;
    name: string;
    password?: string;
    referralCode: string;
    usedReferral?: string;
    coins: number;
    referralCount: number;
    joinedAt: string;
}

export interface Order {
    id: string;
    userEmail: string;
    type: string;
    amount: number;
    details: string;
    status: 'Pending' | 'Completed';
    date: string;
    txnId?: string;
}

// --- API HELPERS ---

export const sendToFormspree = async (data: any) => {
    try {
        await fetch(CONFIG.FORMSPREE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return true;
    } catch (e) {
        console.error("Formspree Error", e);
        return false;
    }
};

export const openUPI = (amount: number, note: string) => {
    const url = `upi://pay?pa=${CONFIG.UPI_ID}&pn=${encodeURIComponent(CONFIG.APP_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
    window.location.href = url;
};

// --- STORAGE HELPERS ---

const KEY_USERS = 'mgh_users';
const KEY_CURRENT = 'mgh_current_user';
const KEY_ORDERS = 'mgh_orders';

export const getUsers = (): User[] => JSON.parse(localStorage.getItem(KEY_USERS) || '[]');
export const saveUsers = (users: User[]) => localStorage.setItem(KEY_USERS, JSON.stringify(users));

export const getCurrentUser = (): User | null => {
    const email = localStorage.getItem(KEY_CURRENT);
    if (!email) return null;
    return getUsers().find(u => u.email === email) || null;
};

export const loginUser = (email: string) => localStorage.setItem(KEY_CURRENT, email);
export const logoutUser = () => localStorage.removeItem(KEY_CURRENT);

export const registerUser = async (data: {name: string, email: string, password: string, referCode?: string}) => {
    const users = getUsers();
    if (users.find(u => u.email === data.email)) throw new Error("Email already exists");

    // Assign a random referral code from config
    const randomRef = CONFIG.REFERRAL_CODES[Math.floor(Math.random() * CONFIG.REFERRAL_CODES.length)] + Math.floor(1000 + Math.random() * 9000);

    const newUser: User = {
        name: data.name,
        email: data.email,
        password: data.password, // Simple storage, in real app hash this
        referralCode: randomRef,
        usedReferral: data.referCode,
        coins: 0,
        referralCount: 0,
        joinedAt: new Date().toISOString()
    };

    // If user used a referral code, add coins to the referrer (simulated)
    if (data.referCode) {
        const referrer = users.find(u => u.referralCode === data.referCode);
        if (referrer) {
            referrer.coins += CONFIG.COINS_PER_REFERRAL;
            referrer.referralCount += 1;
        }
    }

    users.push(newUser);
    saveUsers(users);
    loginUser(newUser.email);
    
    // Notify Admin
    await sendToFormspree({
        _subject: "NEW USER REGISTRATION",
        ...newUser
    });

    return newUser;
};

export const updateUserCoins = (amount: number) => {
    const user = getCurrentUser();
    if (!user) return;
    
    const users = getUsers();
    const target = users.find(u => u.email === user.email);
    if (target) {
        target.coins += amount;
        saveUsers(users);
    }
};

export const addOrder = async (order: Omit<Order, 'id' | 'date' | 'userEmail'>, txnId: string) => {
    const user = getCurrentUser();
    if (!user) return;

    const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        userEmail: user.email,
        date: new Date().toISOString(),
        txnId,
        ...order
    };

    const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
    orders.unshift(newOrder);
    localStorage.setItem(KEY_ORDERS, JSON.stringify(orders));

    await sendToFormspree({
        _subject: `NEW ORDER: ${order.type} - ₹${order.amount}`,
        customer: user.name,
        email: user.email,
        phone: "From Profile", // Simplified for this flow
        transactionId: txnId,
        ...order
    });

    return newOrder;
};

export const getMyOrders = () => {
    const user = getCurrentUser();
    if (!user) return [];
    const orders = JSON.parse(localStorage.getItem(KEY_ORDERS) || '[]');
    return orders.filter((o: Order) => o.userEmail === user.email);
};