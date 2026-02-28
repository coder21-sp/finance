import React from 'react'
import Header from './components/Header'
import SummaryExpenses from './components/SummaryExpenses'
import TransactionForm from './components/TransactionForm'
import TransactionsList from './components/TransactionsList'
import AnalyticsWidget from './components/AnalyticsWidget'
import ParticlesBackground from './components/ParticlesBackground'
import './index.css'

const App = () => {
  return (
    <>
      <ParticlesBackground />
      <main className='container'>
      <Header />
      <SummaryExpenses />
      
      <div className="dashboard-grid">
        <div className="flex-col">
          <TransactionForm />
          <AnalyticsWidget />
        </div>
        <div className="flex-col">
           <TransactionsList />
        </div>
      </div>
    </main>
    </>
  )
}

export default App