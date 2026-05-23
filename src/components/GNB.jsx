
import React from 'react';

const GNB = ({ currentPage, onNavClick }) => {
    // Define navigation items based on plan.md and previous Header
    const navItems = [
        { id: 'dashboard', label: 'DASHBOARD', href: '#dashboard' },
        { id: 'community', label: 'COMMUNITY', href: '#community' },
        { id: 'reservations', label: 'RESERVATIONS', href: '#reservations' },
        { id: 'campustour', label: 'campustour', href: '#campustour' },
    ];

    return (
        <header className="bg-background border-b border-[#0D337F]/10 h-[80px] sticky top-0 z-50 flex justify-between items-center px-8 w-full z-50">
            <div className="flex items-center gap-4">
                <img alt="Baekseok University Logo" className="h-10 w-10 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIBk-lMVMxZQaKZhIR5QJvx2LN1LwxRcwW8aebQTN5SRvq5bV-Aw4mdPIckPKtwIGQeCDIMIp9WtPoLEh1xfy9i8RTHgtUuMIfPQ1NASTR-sRPjnu3qAqnNQS623ByqMDGlI3WJtMkz0haS9xCdff3P4rvG7B8ScEiw4nHXSWEy1OmOBxbBjMMhnDWpZaO_SvC77h-DmUAD8fS_nJEqVoyTqt-6BevLE8PK6MiiSeOcJB3e-9pEXkUpqPxC4ecsX71OUP8xcR7jw" />
                <div className="font-serif text-2xl text-bu-cobalt">Baekseok Student Hub</div>
            </div>
            <nav className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase font-semibold text-text-muted">
                {navItems.map(item => (
                    <a
                        key={item.id}
                        className={`hover:text-bu-cobalt transition-colors ${currentPage === item.id ? 'border-b-2 border-bu-gold pb-1 text-bu-cobalt' : ''}`}
                        href={item.href}
                        onClick={(e) => {
                            e.preventDefault(); // Prevent default anchor behavior
                            onNavClick(item.id); // Call the handler from App.jsx
                        }}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
            <div className="flex items-center gap-4 text-bu-cobalt">
                <span className="material-symbols-outlined cursor-pointer text-2xl" onClick={() => onNavClick('profile')}>account_circle</span>
            </div>
        </header>
    );
};

export default GNB;
