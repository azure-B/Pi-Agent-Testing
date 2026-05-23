import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import GNB from './components/GNB';
import Community from './pages/Community';
import Reservation from './pages/Reservation';

const HeroSection = () => (
    <section className="mb-12">
        <h1 className="text-5xl mb-4">Welcome, 김백석</h1>
        <p className="font-sans text-lg text-text-muted border-l-2 border-primary pl-4">
            202612345<br/>
            컴퓨터공학부 / 소프트웨어 전공
        </p>
    </section>
);

const CampusDigest = () => (
    <div className="mb-12">
        <h2 className="text-3xl section-title">Campus Digest</h2>
        <div className="flex flex-col gap-6">
            <article className="border-b border-gray-200 pb-6">
                <span className="font-sans text-sm text-primary uppercase tracking-widest mb-2 block font-semibold">중요 공지</span>
                <h3 className="text-xl text-text-main mb-2">2026학년도 1학기 수강신청 일정 안내</h3>
                <p className="font-sans text-base text-text-muted">수강신청 기간은 2월 10일부터 2월 14일까지입니다. 전공 필수 과목을 우선적으로 확인하시기 바랍니다.</p>
            </article>
            <article className="border-b border-gray-200 pb-6">
                <span className="font-sans text-sm text-primary uppercase tracking-widest mb-2 block font-semibold">시설 현황</span>
                <h3 className="text-xl text-text-main mb-4">스터디룸 예약 현황</h3>
                <div className="flex flex-col gap-3 border-l border-gold pl-4">
                    <div className="flex gap-4 items-center">
                        <span className="font-sans text-sm w-16 text-text-muted">09:00</span>
                        <span className="font-sans text-base text-text-main">도서관 스터디룸 A (사용중)</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="font-sans text-sm w-16 text-text-muted">11:00</span>
                        <span className="font-sans text-base text-primary font-bold">IT센터 랩실 3 (예약가능)</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="font-sans text-sm w-16 text-text-muted">14:00</span>
                        <span className="font-sans text-base text-text-main">학생회관 동아리실 C (예약됨)</span>
                    </div>
                </div>
            </article>
        </div>
    </div>
);

const AcademicStanding = () => (
    <div>
        <h2 className="text-3xl section-title">학점 및 수강 현황</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
            <div>
                <h3 className="text-xl text-text-main mb-6 section-title border-gray-200">이수 학점 현황</h3>
                <div className="flex flex-col gap-6">
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="font-sans text-sm uppercase tracking-widest text-text-muted font-semibold">전공 필수/선택</span>
                            <span className="font-sans text-base text-primary font-bold">54 <span className="text-text-muted font-normal">/ 66</span></span>
                        </div>
                        <div className="w-full bg-gray-200 h-1">
                            <div className="bg-primary h-1" style={{ width: '81%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="font-sans text-sm uppercase tracking-widest text-text-muted font-semibold">교양 필수/선택</span>
                            <span className="font-sans text-base text-primary font-bold">32 <span className="text-text-muted font-normal">/ 40</span></span>
                        </div>
                        <div className="w-full bg-gray-200 h-1">
                            <div className="bg-primary h-1 opacity-80" style={{ width: '80%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="font-sans text-sm uppercase tracking-widest text-text-muted font-semibold">일반 선택</span>
                            <span className="font-sans text-base text-primary font-bold">9 <span className="text-text-muted font-normal">/ 34</span></span>
                        </div>
                        <div className="w-full bg-gray-200 h-1">
                            <div className="bg-gold h-1" style={{ width: '26%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <h3 className="text-xl text-text-main mb-6 section-title border-gray-200">이번 학기 수강 과목</h3>
                <ul className="flex flex-col gap-4">
                    <li className="flex justify-between items-center pb-4 border-b border-gray-200">
                        <div>
                            <span className="font-sans text-sm text-primary block mb-1 font-semibold">전공필수 • 3학점</span>
                            <span className="font-sans text-lg text-text-main font-bold">소프트웨어공학</span>
                        </div>
                        <span className="px-3 py-1 bg-surface text-text-main font-sans text-sm rounded-full border border-gray-200">수강중</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-gray-200">
                        <div>
                            <span className="font-sans text-sm text-primary block mb-1 font-semibold">전공선택 • 3학점</span>
                            <span className="font-sans text-lg text-text-main font-bold">인공지능기초</span>
                        </div>
                        <span className="px-3 py-1 bg-surface text-text-main font-sans text-sm rounded-full border border-gray-200">수강중</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-gray-200">
                        <div>
                            <span className="font-sans text-sm text-gold block mb-1 font-semibold">교양필수 • 2학점</span>
                            <span className="font-sans text-lg text-text-main font-bold">기독교의 이해</span>
                        </div>
                        <span className="px-3 py-1 bg-surface text-text-main font-sans text-sm rounded-full border border-gray-200">수강중</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
);

const GpaSummary = () => (
    <div className="bg-surface-white border border-gray-200 p-8 mb-8">
        <h2 className="text-2xl section-title">학적 및 성적 요약</h2>
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                <span className="font-sans text-sm uppercase tracking-widest text-text-muted font-semibold">평점평균</span>
                <span className="font-sans text-2xl text-primary">4.25 <span className="text-base text-text-muted">/ 4.5</span></span>
            </div>
            <div className="flex justify-between items-end">
                <span className="font-sans text-sm uppercase tracking-widest text-text-muted font-semibold">이수학점</span>
                <span className="font-sans text-2xl text-primary">95 <span className="text-base text-text-muted">/ 140</span></span>
            </div>
        </div>
    </div>
);

const StudentSquare = () => (
    <div className="bg-surface-white border border-gray-200 p-8">
        <h2 className="text-2xl section-title">학생 광장</h2>
        <div className="flex gap-6 border-b border-gray-200 mb-6 pb-2 font-sans text-sm uppercase tracking-widest font-semibold">
            <span className="text-primary border-b-2 border-gold pb-2 cursor-pointer">장학 공고</span>
            <span className="text-text-muted hover:text-primary cursor-pointer transition-colors">커뮤니티</span>
            <span className="text-text-muted hover:text-primary cursor-pointer transition-colors">과사무실 공지</span>
        </div>
        <ul className="flex flex-col gap-6">
            <li className="pb-4 border-b border-gray-100">
                <span className="font-sans text-xs text-primary uppercase tracking-widest mb-1 block font-semibold">[장학공고]</span>
                <h4 className="text-lg text-text-main mb-1">2026학년도 1학기 백석 사랑 장학금</h4>
                <p className="font-sans text-sm text-text-muted">학업 성적이 우수한 학생을 위한 장학금 안내입니다.</p>
            </li>
            <li className="pb-4 border-b border-gray-100">
                <span className="font-sans text-xs text-primary uppercase tracking-widest mb-1 block font-semibold">[커뮤니티]</span>
                <h4 className="text-lg text-text-main mb-1">제2회 백석 대학생 창업 아이디어 챌린지</h4>
                <p className="font-sans text-sm text-text-muted">창업 아이디어 경진대회. 최대 500만원 지원.</p>
            </li>
            <li className="pb-4 border-b border-gray-100">
                <span className="font-sans text-xs text-primary uppercase tracking-widest mb-1 block font-semibold">[과사무실 공지]</span>
                <h4 className="text-lg text-text-main mb-1">2026학년도 1학기 과사무실 국가 장학금 신청</h4>
                <p className="font-sans text-sm text-text-muted">과사무실 고지 사항: 국가장학금 신청 기간 및 방법 가이드.</p>
            </li>
        </ul>
    </div>
);

const Footer = () => (
    <footer className="bg-primary text-surface-white w-full border-t border-gold flex flex-col md:flex-row justify-between items-center py-12 px-8 mt-20">
        <div className="font-serif text-2xl mb-6 md:mb-0">Baekseok University</div>
        <nav className="flex flex-wrap gap-6 justify-center md:justify-end mb-6 md:mb-0 font-sans text-sm opacity-80">
            <a className="hover:text-gold transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-gold transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-gold transition-colors" href="#">Campus Directory</a>
            <a className="hover:text-gold transition-colors" href="#">Contact Support</a>
        </nav>
        <div className="font-sans text-xs opacity-60 text-center md:text-right">
            © 2024 Baekseok University. All rights reserved. Intellectual Rigour & Academic Excellence.
        </div>
    </footer>
);

const App = () => {
    const [currentPage, setCurrentPage] = useState('dashboard'); // Initial page

    const handleNavClick = (pageId) => {
        setCurrentPage(pageId);
        window.location.hash = pageId; // Update hash for bookmarking/sharing
    };

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.substring(1); // Remove '#'
            // Validate hash against known pages
            const validPages = ['dashboard', 'community', 'departments', 'reservations'];
            if (hash && validPages.includes(hash)) {
                setCurrentPage(hash);
            } else {
                setCurrentPage('dashboard'); // Default to dashboard if hash is empty or invalid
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
            <main className="flex-grow px-6 md:px-16 py-12 max-w-7xl mx-auto w-full">
                {currentPage === 'dashboard' && (
                    <>
                        <HeroSection />
                        <div className="dashboard-grid">
                            <div className="dashboard-main">
                                <CampusDigest />
                                <AcademicStanding />
                            </div>
                            <div className="dashboard-sidebar">
                                <GpaSummary />
                                <StudentSquare />
                            </div>
                        </div>
                    </>
                )}
                {currentPage === 'community' && <Community />}
                {/* Add other pages here */}
                {currentPage === 'departments' && <div>Departments Page Content</div>}
                {currentPage === 'reservations' && <Reservation />}
            </main>
            <Footer />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));

export default App
