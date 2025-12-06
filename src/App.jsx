import { useState } from 'react';
import { LayoutGrid, Store, PieChart, Send, Menu, X, Wallet } from 'lucide-react';
import Invest from './components/Invest';
import Franchise from './components/Franchise';
import MyInvestments from './components/MyInvestments';
import Waitlist from './components/Waitlist';

function App() {
    const [activeTab, setActiveTab] = useState('invest');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigation = [
        { id: 'invest', label: 'Invest', icon: LayoutGrid },
        { id: 'franchise', label: 'Franchise', icon: Store },
        { id: 'my-investments', label: 'My Investments', icon: PieChart },
        { id: 'waitlist', label: 'Join Waitlist', icon: Send },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'invest': return <Invest />;
            case 'franchise': return <Franchise />;
            case 'my-investments': return <MyInvestments />;
            case 'waitlist': return <Waitlist />;
            default: return <Invest />;
        }
    };

    return (
        <div className="min-h-screen bg-background text-primary selection:bg-accent/20">
            {/* Navigation Bar */}
            <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <button
                            onClick={() => setActiveTab('invest')}
                            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                        >
                            <div className="w-8 h-8 bg-gradient-to-tr from-primary to-slate-700 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                                <Wallet className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-slate-600">
                                Oasis Crowd
                            </span>
                        </button>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`
                      flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive
                                                ? 'bg-slate-100 text-primary shadow-sm'
                                                : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                                            }
                    `}
                                    >
                                        <Icon className={`w-4 h-4 ${isActive ? 'text-accent' : ''}`} />
                                        <span>{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors"
                            >
                                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-b border-slate-100 bg-surface">
                        <div className="px-4 pt-2 pb-4 space-y-1">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            setActiveTab(item.id);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`
                      w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-colors
                      ${isActive
                                                ? 'bg-slate-50 text-primary'
                                                : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                                            }
                    `}
                                    >
                                        <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : ''}`} />
                                        <span>{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {renderContent()}
            </main>
        </div>
    );
}

export default App;
