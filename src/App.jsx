import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import GNB from './components/GNB';
import Community from './pages/Community';
import Reservation from './pages/Reservation';
import Campustour from './pages/Campustour';
import Dashboard from './pages/Dashboard'; // Import the new Dashboard component
import Footer from './components/Footer'
import Login from './pages/login'
// Import common CSS
import './css/common.css';
// Import page-specific CSS
import './css/pages/Campustour.css'; 
import Profile from './pages/Profile';

// Removed WelcomeSection, NoticesAndFee`dsSection, DepartmentGatewaysSection

const App = () => {
    const [currentPage, setCurrentPage] = useState('login'); // Initial page

    const handleNavClick = (pageId) => {
        setCurrentPage(pageId);
        window.location.hash = pageId; // Update hash for bookmarking/sharing
    };

    // --- Refactored useEffect for hash handling, now includes 'campustour' ---
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.substring(1); // Remove '#'
            // The validPages array has been updated to include 'campustour'
            // IMPORTANT: 'departments' is a placeholder page in App.jsx, and should map to a new component if needed.
            // For now, we just need 'dashboard' to be handled.
            const validPages = ['dashboard', 'community', 'departments', 'reservations', 'campustour', 'profile']; // 'departments' is still a placeholder here
            if (hash && validPages.includes(hash)) {
                setCurrentPage(hash);
            } else {
                setCurrentPage('login'); // Default to login if hash is empty or invalid
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Initial check on mount

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []); // Empty dependency array ensures this runs only once on mount and unmount

    return (
        <div className="min-h-screen flex flex-col bg-surface">
            <GNB currentPage={currentPage} onNavClick={handleNavClick} />
            <main className="flex-grow px-60"> {/* Removed px-padding and max-width here to let sections control their width */ }
                {currentPage === 'login' && <Login />}
                {currentPage === 'community' && <Community />}
                {currentPage === 'departments' && <div>Departments Page Content</div>}
                {currentPage === 'reservations' && <Reservation />}
                {currentPage === 'campustour' && <Campustour />}
                {currentPage === 'profile' && <Profile />}
            </main>
            <Footer />
        </div>
    );
};



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));

export default App;
