import React from 'react'
import { useMyStore } from '../store/myStore'

// Map categories to emojis
const categoryEmojis = {
    food: "🍔", dining: "🍽️", groceries: "🛒", transport: "🚕", fuel: "⛽",
    rent: "🏠", utilities: "💡", internet: "🌐", phone: "📱", salary: "💰",
    freelance: "💻", business: "📈", entertainment: "🍿", shopping: "🛍️",
    health: "⚕️", education: "📚", gift: "🎁", travel: "✈️"
};

const getCategoryEmoji = (category) => {
    const key = category?.toLowerCase().trim();
    for (const [k, v] of Object.entries(categoryEmojis)) {
        if (key && key.includes(k)) return v;
    }
    return "🧾"; // default
};

const TransactionsList = () => {
    const transactions = [...useMyStore((state) => state.transactions)].reverse() // newest first
    const deleteTransaction = useMyStore((state) => state.deleteTransaction)

    return (
        <section className='card'>
            <div className='card-header'>
                <h3>Recent Transactions</h3>
            </div>
            
            <div className='transaction-list'>
                {transactions.length === 0 ? (
                    <div className="empty-state">
                        <div style={{fontSize: '48px', marginBottom: '16px'}}>📄</div>
                        <p>No transactions yet</p>
                    </div>
                ) : (
                    transactions.map((t) => (
                        <div key={t.id} className='transaction-item'>
                            <div className='transaction-info'>
                                <div className={`transaction-icon ${t.type}`}>
                                    {getCategoryEmoji(t.category)}
                                </div>
                                <div className='transaction-details'>
                                    <h4>{t.title || 'Untitled'}</h4>
                                    <p>{t.category || t.type}</p>
                                </div>
                            </div>
                            
                            <div className='transaction-actions'>
                                <div className={`transaction-amount text-${t.type}`}>
                                    {t.type === 'income' ? '+' : '-'}₹{t.amount?.toLocaleString()}
                                </div>
                                <button 
                                    className="btn-icon" 
                                    onClick={() => deleteTransaction(t.id)} 
                                    title="Delete transaction"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>
    )
}

export default TransactionsList