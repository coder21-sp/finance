import React, { useState } from 'react'
import { useMyStore } from '../store/myStore'

const TransactionForm = () => {
    const addTransaction = useMyStore((state) => state.addTransaction)
    const [form, setForm] = useState({
        title: "",
        amount: "",
        type: "expense",
        category: ""
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        addTransaction({ ...form, amount: Number(form.amount), id: Date.now() })
        setForm({
            title: "",
            amount: "",
            type: "expense",
            category: ""
        })
    }

    return (
        <section className='card' style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className='card-header'>
                <h3>Add Transaction</h3>
            </div>
            
            <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="form-group">
                    <label>Title</label>
                    <input 
                        placeholder='e.g. Groceries or Salary' 
                        required 
                        value={form.title} 
                        onChange={(e) => setForm({ ...form, title: e.target.value })} 
                    />
                </div>
                
                <div className="form-group">
                    <label>Amount (₹)</label>
                    <input 
                        type="number" 
                        placeholder='0.00' 
                        required 
                        value={form.amount} 
                        onChange={(e) => setForm({ ...form, amount: e.target.value })} 
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <input 
                        placeholder='e.g. Food, Rent, Salary' 
                        required 
                        value={form.category} 
                        onChange={(e) => setForm({ ...form, category: e.target.value })} 
                    />
                </div>
                
                <div className="form-group">
                    <label>Type</label>
                    <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>
                </div>
                
                <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
                    <button type='submit' className='btn' style={{ width: '100%' }}>
                        + Add Transaction
                    </button>
                </div>
            </form>
        </section>
    )
}

export default TransactionForm