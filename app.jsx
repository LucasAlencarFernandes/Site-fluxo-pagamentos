import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import { ChatbotProvider } from './context/ChatbotContext';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Dashboard/Header';
import StatsCards from './components/Dashboard/StatsCards';
import ChartsContainer from './components/Dashboard/Charts/ChartsContainer';
import Filters from './components/Dashboard/Filters';
import RecentActivity from './components/Dashboard/RecentActivity';
import Chatbot from './components/Chatbot/Chatbot';
import './styles/globals.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate: new Date()
  });

  return (
    <DashboardProvider>
      <ChatbotProvider>
        <div className="min-h-screen bg-gray-50">
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
          
          <div className="lg:pl-72">
            <Header setSidebarOpen={setSidebarOpen} />
            
            <main className="py-10">
              <div className="px-4 sm:px-6 lg:px-8">
                {/* Filtros */}
                <Filters 
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                />
                
                {/* Cards de Estatísticas */}
                <StatsCards />
                
                {/* Gráficos */}
                <ChartsContainer dateRange={dateRange} />
                
                {/* Atividade Recente */}
                <RecentActivity />
              </div>
            </main>
          </div>
          
          {/* Chatbot */}
          <Chatbot />
        </div>
      </ChatbotProvider>
    </DashboardProvider>
  );
}

export default App;