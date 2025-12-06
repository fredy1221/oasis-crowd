import { Store, MapPin, DollarSign, Award, ArrowRight, Building2, TrendingUp } from 'lucide-react';

const franchises = [
    {
        id: 1,
        name: 'Brew & Bean Co.',
        description: 'Premium specialty coffee chain with a modern, minimalist aesthetic.',
        fee: '$35,000',
        investment: '$150k - $250k',
        locations: 'UAE, KSA, Qatar',
        roi: '18-24 months',
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000',
        logo: 'BB'
    },
    {
        id: 2,
        name: 'Green Basket',
        description: 'Organic health food and juice bar franchise.',
        fee: '$25,000',
        investment: '$100k - $180k',
        locations: 'Lebanon, Jordan, Egypt',
        roi: '16-20 months',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000',
        logo: 'GB'
    },
    {
        id: 3,
        name: 'TechFix Station',
        description: 'Rapid electronics repair and accessory retail centers.',
        fee: '$15,000',
        investment: '$50k - $80k',
        locations: 'GCC Wide',
        roi: '12-16 months',
        image: 'https://images.unsplash.com/photo-1597872252165-482c124d8221?auto=format&fit=crop&q=80&w=1000',
        logo: 'TF'
    },
    {
        id: 4,
        name: 'Fitness Pulse 24/7',
        description: 'Automated 24-hour gym concept with low staffing needs.',
        fee: '$45,000',
        investment: '$300k - $500k',
        locations: 'UAE, KSA, Kuwait',
        roi: '24-30 months',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000',
        logo: 'FP'
    },
    {
        id: 5,
        name: 'Little Scholars',
        description: 'Premium early childhood education and daycare centers.',
        fee: '$50,000',
        investment: '$250k - $400k',
        locations: 'Riyadh, Jeddah, Doha',
        roi: '24-36 months',
        image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=1000',
        logo: 'LS'
    },
    {
        id: 6,
        name: 'Burger Forge',
        description: 'Gourmet smash burger concept with high-tech kitchen.',
        fee: '$40,000',
        investment: '$200k - $350k',
        locations: 'Across MEA',
        roi: '18-22 months',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
        logo: 'BF'
    }
];

export default function Franchise() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Franchise Opportunities
                </h2>
                <p className="text-lg text-slate-600">
                    Partner with established brands and start your journey with a proven business model.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {franchises.map((brand) => (
                    <div key={brand.id} className="card group flex flex-col h-full overflow-hidden">
                        {/* Image Header with Logo Overlay */}
                        <div className="relative h-48 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10" />
                            <img
                                src={brand.image}
                                alt={brand.name}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute -bottom-6 left-6 z-20">
                                <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center text-xl font-bold text-primary border-4 border-white">
                                    {brand.logo}
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 pt-10 flex-1 flex flex-col">
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                                    {brand.name}
                                </h3>
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {brand.description}
                                </p>
                            </div>

                            {/* Key Stats */}
                            <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-lg">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 flex items-center"><Award className="w-4 h-4 mr-2" />Franchise Fee</span>
                                    <span className="font-semibold text-slate-900">{brand.fee}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 flex items-center"><DollarSign className="w-4 h-4 mr-2" />Total Inv.</span>
                                    <span className="font-semibold text-slate-900">{brand.investment}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 flex items-center"><TrendingUp className="w-4 h-4 mr-2" />Exp. ROI</span>
                                    <span className="font-semibold text-slate-900">{brand.roi}</span>
                                </div>
                            </div>

                            <div className="flex items-center text-xs font-medium text-slate-500 mb-6 bg-white border border-slate-200 rounded-md p-2 w-fit">
                                <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                                Available in: {brand.locations}
                            </div>

                            <button className="mt-auto w-full px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium transition-all duration-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 active:scale-95 flex items-center justify-center space-x-2">
                                <span>Request Info</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
