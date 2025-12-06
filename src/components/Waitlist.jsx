import { useState } from 'react';
import { Send, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function Waitlist() {
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const { error } = await supabase
                .from('waitlist')
                .insert([{ email, location }]);

            if (error) throw error;

            setIsSuccess(true);
            setEmail('');
            setLocation('');
        } catch (err) {
            console.error('Error submitting to waitlist:', err);
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                    <Send className="w-10 h-10 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">You're on the list!</h2>
                <p className="text-lg text-slate-600 max-w-md">
                    Thank you for joining. We'll verify your location and notify you when Oasis Crowd is available in your region.
                </p>
                <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-primary font-medium hover:text-accent underline underline-offset-4"
                >
                    Register another email
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-full max-w-xl">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Join the Waitlist</h2>
                    <p className="text-lg text-slate-600">
                        Get early access to exclusive investment opportunities in the Middle East's fastest-growing startups.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="card p-8 space-y-6 shadow-xl shadow-slate-200/50">
                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                            Email Address
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                required
                                className="w-full pl-4 pr-10 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-400"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Send className="w-5 h-5 text-slate-400 absolute right-3 top-3.5" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="location" className="block text-sm font-medium text-slate-700">
                            Location / Region
                        </label>
                        <div className="relative">
                            <input
                                id="location"
                                type="text"
                                required
                                className="w-full pl-4 pr-10 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-400"
                                placeholder="e.g. Dubai, Riyadh..."
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                            <MapPin className="w-5 h-5 text-slate-400 absolute right-3 top-3.5" />
                        </div>
                    </div>

                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-sm text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Joining...</span>
                            </>
                        ) : (
                            <span>Join Waitlist</span>
                        )}
                    </button>

                    <p className="text-xs text-center text-slate-400 mt-4">
                        By joining, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </form>
            </div>
        </div>
    );
}
