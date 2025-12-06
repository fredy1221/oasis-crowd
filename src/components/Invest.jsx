import { useState } from 'react';
import { Users, Target, ArrowRight, MapPin, ArrowLeft, Briefcase, DollarSign, FileText, Shield, MessageCircle } from 'lucide-react';

const companies = [
    // ROW 1: Mixed Countries (UAE, Lebanon, KSA)
    {
        id: 4,
        name: 'Dubai FinTech',
        description: 'Blockchain-based remittance for expat workers.',
        raised: 2100000,
        target: 5000000,
        investors: 410,
        minInv: 1000,
        image: 'https://images.unsplash.com/photo-1518684079858-191c49182759?auto=format&fit=crop&q=80&w=1000',
        tags: ['FinTech', 'UAE'],
        location: 'Dubai, UAE',
        founder: 'Amira R.',
        prevFunding: '$1M Series A'
    },
    {
        id: 1,
        name: 'Cedar Solar Solutions',
        description: 'Affordable solar micro-grids for mountain villages.',
        raised: 450000,
        target: 800000,
        investors: 120,
        minInv: 500,
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1000',
        tags: ['Energy', 'Lebanon'],
        location: 'Beirut, Lebanon',
        founder: 'Nadim K.',
        prevFunding: '$50k Seed (2022)'
    },
    {
        id: 6,
        name: 'Riyadh Logistics',
        description: 'Last-mile delivery automation for the Kingdom.',
        raised: 3500000,
        target: 6000000,
        investors: 320,
        minInv: 2000,
        image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=1000',
        tags: ['Logistics', 'KSA'],
        location: 'Riyadh, KSA',
        founder: 'Faisal S.',
        prevFunding: '$1.5M Seed'
    },

    // ROW 2: Mixed (Lebanon, UAE, KSA)
    {
        id: 2,
        name: 'Byblos AgriTech',
        description: 'Smart irrigation systems for optimizing water usage.',
        raised: 200000,
        target: 500000,
        investors: 45,
        minInv: 250,
        image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1000',
        tags: ['AgriTech', 'Lebanon'],
        location: 'Jbeil, Lebanon',
        founder: 'Sarah H.',
        prevFunding: 'Bootstrapped'
    },
    {
        id: 5,
        name: 'Desert Bloom AI',
        description: 'AI models optimized for arid climate cultivation.',
        raised: 900000,
        target: 1500000,
        investors: 145,
        minInv: 1000,
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
        tags: ['AI', 'UAE'],
        location: 'Abu Dhabi, UAE',
        founder: 'Tariq A.',
        prevFunding: '$250k Seed'
    },
    {
        id: 7,
        name: 'Red Sea Desalination',
        description: 'Eco-friendly water desalination technology.',
        raised: 1200000,
        target: 4000000,
        investors: 200,
        minInv: 1500,
        image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&q=80&w=1000',
        tags: ['Cleantech', 'KSA'],
        location: 'Jeddah, KSA',
        founder: 'Dr. Omar B.',
        prevFunding: '$500k Research Grant'
    },

    // ROW 3: Remaining (Lebanon, Egypt, Qatar)
    {
        id: 3,
        name: 'Phoenician Crafts',
        description: 'E-commerce platform connecting local artisans to the world.',
        raised: 150000,
        target: 300000,
        investors: 85,
        minInv: 100,
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=1000',
        tags: ['E-commerce', 'Lebanon'],
        location: 'Batroun, Lebanon',
        founder: 'Karim M.',
        prevFunding: '$20k Grant'
    },
    {
        id: 8,
        name: 'Cairo EdTech',
        description: 'Interactive STEM learning for K-12 students.',
        raised: 300000,
        target: 600000,
        investors: 150,
        minInv: 200,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1000',
        tags: ['EdTech', 'Egypt'],
        location: 'Cairo, Egypt',
        founder: 'Layla E.',
        prevFunding: '$75k Accelerator'
    },
    {
        id: 9,
        name: 'Doha Health',
        description: 'Telemedicine platform connecting patients to specialists.',
        raised: 1800000,
        target: 2500000,
        investors: 215,
        minInv: 2000,
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1000',
        tags: ['HealthTech', 'Qatar'],
        location: 'Doha, Qatar',
        founder: 'Dr. Hassan J.',
        prevFunding: '$400k Seed'
    }
];

const tabs = [
    { id: 'pitch', label: 'Pitch', icon: Briefcase },
    { id: 'analysis', label: 'Oasis Analysis', icon: Target },
    { id: 'conditions', label: 'Conditions', icon: Shield },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'community', label: 'Community', icon: MessageCircle },
];

export default function Invest() {
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [activeTab, setActiveTab] = useState('pitch');

    const selectedCompany = companies.find(c => c.id === selectedCompanyId);

    // DETAIL VIEW
    if (selectedCompany) {
        const progress = (selectedCompany.raised / selectedCompany.target) * 100;

        return (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <button
                    onClick={() => setSelectedCompanyId(null)}
                    className="flex items-center text-slate-500 hover:text-primary mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Opportunities
                </button>

                {/* Company Header */}
                <div className="card p-8 mb-8">
                    <div className="flex flex-col md:flex-row gap-8">
                        <img
                            src={selectedCompany.image}
                            alt={selectedCompany.name}
                            className="w-full md:w-48 h-48 object-cover rounded-xl shadow-md"
                        />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{selectedCompany.name}</h1>
                                    <div className="flex items-center text-slate-500 mb-4">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        <span>{selectedCompany.location}</span>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                                    {selectedCompany.tags.join(', ')}
                                </span>
                            </div>

                            <p className="text-lg text-slate-600 mb-6">{selectedCompany.description}</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-slate-100">
                                <div>
                                    <span className="block text-sm text-slate-500 mb-1">Run by</span>
                                    <span className="font-semibold text-slate-900">{selectedCompany.founder}</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-slate-500 mb-1">Previous Funding</span>
                                    <span className="font-semibold text-slate-900">{selectedCompany.prevFunding}</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-slate-500 mb-1">Target</span>
                                    <span className="font-semibold text-slate-900">${selectedCompany.target.toLocaleString()}</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-slate-500 mb-1">Min Investment</span>
                                    <span className="font-semibold text-slate-900">${selectedCompany.minInv}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Tabs */}
                <div className="card overflow-hidden">
                    <div className="flex border-b border-slate-100 overflow-x-auto">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                    flex items-center px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors
                    ${isActive
                                            ? 'border-accent text-accent bg-slate-50'
                                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                                        }
                  `}
                                >
                                    <Icon className="w-4 h-4 mr-2" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="p-12 text-center min-h-[300px] flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            {(() => {
                                const TabIcon = tabs.find(t => t.id === activeTab)?.icon;
                                return <TabIcon className="w-8 h-8 text-slate-400" />;
                            })()}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">
                            {tabs.find(t => t.id === activeTab)?.label}
                        </h3>
                        <p className="text-slate-500">
                            Detailed information coming soon.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // LIST VIEW
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Investment Opportunities
                </h2>
                <p className="text-lg text-slate-600">
                    Discover and invest in the most promising startups across the Middle East & GCC.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {companies.map((company) => {
                    const progress = (company.raised / company.target) * 100;

                    return (
                        <div key={company.id} className="card group flex flex-col h-full overflow-hidden">
                            {/* Image Header */}
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                <img
                                    src={company.image}
                                    alt={company.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 z-20">
                                    <span className="flex items-center px-2 py-1 bg-black/40 backdrop-blur-md rounded-md text-xs font-medium text-white">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {company.location}
                                    </span>
                                </div>
                                <div className="absolute bottom-4 left-4 z-20">
                                    <div className="flex gap-2">
                                        {company.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 bg-white/20 backdrop-blur-md rounded-md text-xs font-medium text-white ring-1 ring-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-accent transition-colors">
                                            {company.name}
                                        </h3>
                                        <p className="text-sm text-slate-500 line-clamp-2">
                                            {company.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-slate-900">${company.raised.toLocaleString()}</span>
                                        <span className="text-slate-500">{Math.round(progress)}% of ${company.target.toLocaleString()}</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-slate-50">
                                    <div className="flex items-center space-x-2">
                                        <Users className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm font-medium text-slate-700">{company.investors} Investors</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Target className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm font-medium text-slate-700">Min {company.minInv}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSelectedCompanyId(company.id)}
                                    className="mt-auto w-full btn-primary flex items-center justify-center space-x-2 group-hover:shadow-accent/20"
                                >
                                    <span>View Details</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
