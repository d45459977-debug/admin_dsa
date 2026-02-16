import { useState } from 'react';
import { LayoutDashboard, FolderOpen, Link2, MessageSquare, LogOut, Menu, X, FileText } from 'lucide-react';
import { PortfolioManagement } from './PortfolioManagement';
import { OneTimeLinkManagement } from './OneTimeLinkManagement';
import { ContactMessagesManagement } from './ContactMessagesManagement';
import { DashboardOverview } from './DashboardOverview';
import { ProjectBriefForm } from './ProjectBriefForm';
import logoImage from 'figma:asset/36de525d66e8a307ae37c096e5c4a6c29c2434c6.png';

interface DashboardProps {
  onLogout: () => void;
}

type TabType = 'overview' | 'portfolio' | 'links' | 'messages' | 'brief';

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { id: 'overview', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'portfolio', name: 'Portofolio', icon: FolderOpen },
    { id: 'links', name: 'Link Sekali Pakai', icon: Link2 },
    { id: 'messages', name: 'Pesan Kontak', icon: MessageSquare },
    { id: 'brief', name: 'Form Brief Proyek', icon: FileText },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview />;
      case 'portfolio':
        return <PortfolioManagement />;
      case 'links':
        return <OneTimeLinkManagement />;
      case 'messages':
        return <ContactMessagesManagement />;
      case 'brief':
        return <ProjectBriefForm />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1329] via-[#1a1f4d] to-[#252b5c]">
      {/* Top Navigation Bar */}
      <nav className="bg-[#1a1f4d]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <img src={logoImage} alt="DSA" className="h-8 w-8 object-contain" />
              <h1 className="text-white">Digital Studio Agency</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16 bg-[#1a1f4d]/50 backdrop-blur-md border-r border-white/10">
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 pt-16">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <nav className="relative w-64 bg-[#1a1f4d]/95 backdrop-blur-md h-full shadow-xl border-r border-white/10">
              <div className="px-4 py-6 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id as TabType);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 lg:pl-64">
          <div className="px-4 sm:px-6 lg:px-8 py-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}