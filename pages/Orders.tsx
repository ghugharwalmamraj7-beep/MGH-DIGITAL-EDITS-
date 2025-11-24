import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import { getMyOrders, Order } from '../services/storage';

const Orders: React.FC<{onBack: () => void}> = ({ onBack }) => {
    const orders = getMyOrders();

    return (
        <div className="pt-20 px-4 pb-20 min-h-screen">
            <button onClick={onBack} className="mb-6 text-gray-400 hover:text-white">← Back</button>
            <h1 className="text-2xl font-bold mb-6">My Orders</h1>

            <div className="space-y-4">
                {orders.length === 0 ? (
                    <p className="text-center text-gray-500 mt-10">No orders yet.</p>
                ) : (
                    orders.map((order: Order) => (
                        <GlassCard key={order.id} className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-sm text-white">{order.type}</p>
                                <p className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString()}</p>
                                <p className="text-xs text-gray-500 truncate max-w-[150px]">{order.details}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">₹{order.amount}</p>
                                <span className={`text-[10px] px-2 py-1 rounded-full ${order.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                    {order.status}
                                </span>
                            </div>
                        </GlassCard>
                    ))
                )}
            </div>
        </div>
    );
};

export default Orders;