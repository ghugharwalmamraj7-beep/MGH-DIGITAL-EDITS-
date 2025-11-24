import React from 'react';
import { Order } from '../types';
import Card from './ui/Card';

interface OrderHistoryProps {
    orders: Order[];
}

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders }) => {
    return (
        <Card>
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">Your Orders</h2>
            {orders.length === 0 ? (
                <p className="text-gray-400">You haven't placed any orders yet.</p>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white/5 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{order.details}</p>
                                <p className="text-sm text-gray-400">
                                    {new Date(order.timestamp).toLocaleDateString()} - ₹{order.amount}
                                </p>
                                {order.discountAmount && (
                                    <p className="text-xs text-green-400 mt-1">
                                        You saved ₹{order.discountAmount} with code: {order.discountCode}
                                    </p>
                                )}
                            </div>
                             <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                                order.status === 'Completed' ? 'bg-green-500/20 text-green-300' :
                                order.status === 'Processing' ? 'bg-blue-500/20 text-blue-300' :
                                'bg-gray-500/20 text-gray-300'
                            }`}>
                                {order.status}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
};

export default OrderHistory;