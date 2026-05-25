import React, { useState, useEffect } from 'react';
import logo from "../Assets/logo.jpg";
import GoogleTranslate from '../Components/GoogleTranslate';

const BarChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-orange-500">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
);

const ShieldAlertIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-orange-500">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

const BellRingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-orange-500">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        <path d="M2 8c0-2.2.7-4.3 2-6" />
        <path d="M22 8a10 10 0 0 0-2-6" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fadeIn');
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const features = [
        {
            title: "Automated Data Ingestion",
            desc: "Consolidates various data sources like spreadsheets and databases into one unified dashboard.",
            icon: <BarChartIcon />
        },
        {
            title: "Early Risk Detection",
            desc: "Our predictive models flag students at risk of dropping out before it’s too late to make a difference.",
            icon: <ShieldAlertIcon />
        },
        {
            title: "Smart Notifications",
            desc: "Mentors, teachers, and guardians receive timely, actionable alerts to intervene at the most crucial moments.",
            icon: <BellRingIcon />
        },
    ];

    const navLinks = [
        { title: 'Home', href: '#hero' },
        { title: 'Features', href: '#features' },
        { title: 'About', href: '#about' },
        { title: 'Contact', href: '#contact' },
    ];

    return (
        <div className="font-sans bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 text-gray-800 min-h-screen antialiased overflow-x-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>
            {/* Navbar */}
            <header className="bg-white/70 backdrop-blur-lg sticky top-0 z-50 shadow-lg border-b border-orange-100 transition-all duration-300">
                <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
                    {/* Logo */}
                    <div className='cursor-pointer flex items-center group'>
                        <img src={logo} alt="DropTrack AI Logo" className="h-12 w-12 rounded-full object-cover mr-3 transform transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
                        <span className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">DropTrack AI</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (
                            <a key={link.title} href={link.href} className="text-gray-600 hover:text-orange-500 transition-all duration-300 font-medium text-lg relative group">
                                {link.title}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>

                    {/* Login Button */}
                    <div className='flex'>
                        <a href="/login" className="hidden md:inline-block bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-orange-300 transition-all duration-300 hover:scale-110 transform hover:-translate-y-1">
                            Login
                        </a>
                        <div className="z-10 h-12 flex items-center mx-4 px-2 bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                            <GoogleTranslate />
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
                        {isMenuOpen ? <XIcon /> : <MenuIcon />}
                    </button>
                </nav>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white py-4 px-6">
                        {navLinks.map(link => (
                            <a key={link.title} href={link.href} className="block py-2 text-gray-600 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
                                {link.title}
                            </a>
                        ))}
                        <a href="/login" className="block w-full text-center mt-4 bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600">
                            Login
                        </a>
                    </div>
                )}
            </header>

            <main>
                {/* Hero Section */}
                <section id="hero" className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32">
                    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
                        {/* Text Content */}
                        <div className="text-center md:text-left animate-fadeInLeft">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-amber-900 via-orange-700 to-amber-800 bg-clip-text text-transparent mb-4 leading-tight animate-slideInUp">
                                Illuminate the Path to Student Success
                            </h1>
                            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl mx-auto md:mx-0 animate-fadeIn animation-delay-300">
                                Our predictive analytics platform identifies at-risk students, empowering you to intervene early and effectively. Turn data into decisive action.
                            </p>
                            <div className="flex justify-center md:justify-start gap-4 animate-fadeIn animation-delay-600">
                                <a href="#contact" className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-orange-400/50 transition-all duration-500 hover:scale-110 transform hover:-translate-y-2 relative overflow-hidden group">
                                    <span className="relative z-10">Request a Demo</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                                </a>
                                <a href="#features" className="bg-white/80 backdrop-blur-sm text-orange-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:shadow-xl transition-all duration-500 hover:scale-110 transform hover:-translate-y-2 border-2 border-orange-300">
                                    Learn More
                                </a>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative animate-fadeInRight">
                            <div className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur-3xl opacity-60 animate-pulse"></div>
                            <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur-xl opacity-40 animate-spin-slow"></div>
                            <img
                                src={logo}
                                alt="Dashboard preview showing student analytics"
                                className="relative rounded-2xl shadow-2xl mx-auto transform transition-all duration-700 hover:scale-110 hover:rotate-2 w-400 animate-float"
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x450/FFEEE0/4B2C1A?text=DropTrack AI+Dashboard'; }}
                            />
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 md:py-28 bg-white/50 backdrop-blur-sm relative">
                    <div className="container mx-auto px-6 text-center fade-in-section opacity-0">
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent mb-4">Why DropTrack AI?</h2>
                        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-16">
                            We provide the tools you need to foster a proactive and supportive educational environment.
                        </p>
                        <div className="grid md:grid-cols-3 gap-10">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="p-8 rounded-2xl bg-gradient-to-br from-white to-amber-50/80 backdrop-blur-sm border-2 border-orange-200/50 hover:border-orange-400 hover:shadow-2xl hover:shadow-orange-200 hover:-translate-y-4 transition-all duration-500 group cursor-pointer transform perspective-1000"
                                    style={{ animationDelay: `${idx * 150}ms` }}
                                >
                                    <div className="inline-block p-4 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">{feature.icon}</div>
                                    <h3 className="text-xl font-semibold text-amber-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">{feature.title}</h3>
                                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20 md:py-28 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="container mx-auto px-6 grid md:grid-cols-5 gap-12 items-center fade-in-section opacity-0">
                        <div className="md:col-span-2 group">
                            <div className="relative">
                                <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 to-amber-400 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                                <img src="https://placehold.co/500x500/FFD6A5/4B2C1A?text=Our+Mission" alt="Team working collaboratively" className="relative rounded-2xl shadow-2xl transform transition-all duration-700 group-hover:scale-105 group-hover:rotate-1" />
                            </div>
                        </div>
                        <div className="md:col-span-3">
                            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent mb-6">Built for Educators, by Innovators</h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-4 hover:text-gray-900 transition-colors duration-300">
                                DropTrack AI is a lightweight, transparent, and impactful student
                                monitoring system built for public and private institutes. By merging existing
                                data sources and applying clear, predictive logic, we empower educators with
                                actionable insights to prevent student dropouts.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-300">
                                Our mission is to democratize data analytics in education, making powerful tools accessible and affordable for every institution committed to student success.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact/CTA Section */}
                <section id="contact" className="py-20 md:py-28 bg-white/50 backdrop-blur-sm">
                    <div className="container mx-auto px-6 text-center fade-in-section opacity-0">
                        <div className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 rounded-3xl py-16 shadow-2xl overflow-hidden bg-size-200 animate-gradient">
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent"></div>
                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 animate-pulse">Ready to Make a Difference?</h2>
                                <p className="text-lg text-orange-50 max-w-2xl mx-auto mb-8">
                                    Join the growing number of institutions transforming their student support systems. Get in touch for a personalized demo today.
                                </p>
                                <a href="#" className="inline-block bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 hover:shadow-2xl hover:shadow-white/50 transition-all duration-500 hover:scale-110 transform hover:-translate-y-2 relative overflow-hidden group">
                                    <span className="relative z-10">Schedule Your Free Demo</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-amber-100 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-amber-100 to-orange-100 border-t-2 border-orange-300">
                <div className="container mx-auto px-6 py-10 text-center">
                    <p className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">DropTrack AI</p>
                    <div className="flex justify-center gap-6 mb-6">
                        {navLinks.map(link => (
                            <a key={link.title} href={link.href} className="text-gray-600 hover:text-orange-500 transition-all duration-300 hover:scale-110 transform">
                                {link.title}
                            </a>
                        ))}
                    </div>
                    <p className="text-gray-600">&copy; {new Date().getFullYear()} DropTrack AI. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;