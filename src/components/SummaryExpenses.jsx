import React from 'react'
import { useMyStore } from '../store/myStore'

const SummaryExpenses = () => {
    const { income, expenses, balance } = useMyStore().getSummary()
    return (
        <section className='summary-grid'>
            <div className='card summary-card income'>
                <div className='summary-icon'>↓</div>
                <div className='summary-title'>Total Income</div>
                <div className='summary-amount text-income'>₹ {income.toLocaleString()}</div>
            </div>
            
            <div className='card summary-card expense'>
                <div className='summary-icon'>↑</div>
                <div className='summary-title'>Total Expenses</div>
                <div className='summary-amount text-expense'>₹ {expenses.toLocaleString()}</div>
            </div>
            
            <div className='card summary-card balance'>
                <div className='summary-icon'>₹</div>
                <div className='summary-title'>Net Balance</div>
                <div className='summary-amount' style={{color: 'var(--primary-color)'}}>
                    ₹ {balance.toLocaleString()}
                </div>
            </div>
        </section>
    )
}

export default SummaryExpenses