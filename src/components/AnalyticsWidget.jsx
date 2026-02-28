import React from 'react'
import { useMyStore } from '../store/myStore'

const AnalyticsWidget = () => {
    const { income, expenses } = useMyStore().getSummary()
    const total = income + expenses
    const incomePct = total > 0 ? Math.round((income / total) * 100) : 0
    const expensePct = total > 0 ? Math.round((expenses / total) * 100) : 0
    
    // For CSS conic-gradient
    const expDeg = total > 0 ? (expenses / total) * 360 : 0
    
    return (
        <section className='card' style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className='card-header'>
                <h3>Financial Overview</h3>
            </div>
            
            {total === 0 ? (
                <div className="empty-state" style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                    <div style={{fontSize: '48px', marginBottom: '16px'}}>📊</div>
                    <p>Add transactions to see analytics</p>
                </div>
            ) : (
                <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                    <div className="ratio-circle" style={{ '--exp-pct': `${expDeg}deg` }}>
                        <div className="ratio-content">
                            <span>Saved</span>
                            <strong>{incomePct}%</strong>
                        </div>
                    </div>
                    
                    <div className="legend">
                        <div className="legend-item">
                            <div className="legend-dot income"></div>
                            Income ({incomePct}%)
                        </div>
                        <div className="legend-item">
                            <div className="legend-dot expense"></div>
                            Expense ({expensePct}%)
                        </div>
                    </div>

                    <div className="analytics-bars">
                        <div className="bar-row">
                            <div className="bar-label">Income</div>
                            <div className="bar-track">
                                <div className="bar-fill income" style={{width: `${incomePct}%`}}></div>
                            </div>
                            <div className="bar-value text-income">₹{income}</div>
                        </div>
                        <div className="bar-row">
                            <div className="bar-label">Expense</div>
                            <div className="bar-track">
                                <div className="bar-fill expense" style={{width: `${expensePct}%`}}></div>
                            </div>
                            <div className="bar-value text-expense">₹{expenses}</div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default AnalyticsWidget
