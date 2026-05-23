import React from 'react';
import '../css/pages/community.css'; // CSS 파일 임포트

const Community = () => {
    return (
        <div className="flex flex-1 max-w-screen-2xl mx-auto w-full relative z-10 pt-20">
            {/* SideNavBar */}
            <aside className="hidden md:flex flex-col h-[calc(100vh-80px)] w-64 border-r border-outline-variant sticky top-20 pt-8 shrink-0 z-60">
                <div className="px-6 mb-8">
                    <h2 className="font-headline-md text-headline-md text-primary mb-1">학생광장</h2>
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">STUDENT SQUARE</p>
                </div>
                <nav className="flex flex-col gap-2">
                    <a className="flex items-center gap-3 text-on-surface-variant pl-4 py-3 font-label-md hover:bg-surface-container-highest transition-colors" href="#payments">
                        <span className="material-symbols-outlined text-[20px]" data-icon="payments">payments</span>
                        장학 공고
                    </a>
                    <a className="flex items-center gap-3 text-on-surface-variant pl-4 py-3 font-label-md hover:bg-surface-container-highest transition-colors" href="#emoji_events">
                        <span className="material-symbols-outlined text-[20px]" data-icon="emoji_events">emoji_events</span>
                        대회 공고
                    </a>
                    {/* Expanded Community Section - Active state */}
                    <div className="flex flex-col">
                        <a className="flex items-center gap-3 text-secondary border-l-4 border-secondary pl-4 py-3 font-bold bg-surface-bright hover:bg-surface-container-highest transition-colors" href="#groups">
                            <span className="material-symbols-outlined text-[20px]" data-icon="groups">groups</span>
                            커뮤니티
                        </a>
                        <div className="flex flex-col pl-12 py-2 gap-3 border-l-4 border-transparent">
                            <a className="text-on-surface-variant font-label-md hover:text-secondary transition-colors text-sm" href="#mentoring">멘토링</a>
                            <a className="text-on-surface-variant font-label-md hover:text-secondary transition-colors text-sm" href="#teamproject">팀프로젝트</a>
                        </div>
                    </div>
                    <a className="flex items-center gap-3 text-on-surface-variant pl-4 py-3 font-label-md hover:bg-surface-container-highest transition-colors" href="#school">
                        <span className="material-symbols-outlined text-[20px]" data-icon="school">school</span>
                        학과 게시판
                    </a>
                </nav>
            </aside>
            {/* Main Content Area (Editorial Grid) */}
            <main className="flex-1 px-4 md:px-12 py-12 flex flex-col gap-12">
                {/* Page Header */}
                <header className="border-b border-[#C5A880] pb-6 flex justify-between items-end">
                    <div>
                        <h1 className="font-display-lg text-display-lg text-primary mb-2">커뮤니티</h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">A space for academic discourse, mentorship opportunities, and collaborative endeavors across disciplines.</p>
                    </div>
                    <button className="bg-primary text-on-primary font-label-md py-3 px-6 hover:bg-[#1455B7] transition-colors rounded-sm uppercase tracking-wider">
                        글쓰기
                    </button>
                </header>
                {/* Content Grid (Asymmetric) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8"> {/* Corrected typo: grid-cols-12 */}
                    {/* Main Post List (7 columns) */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        {/* Search/Filter */}
                        <div className="flex justify-between items-center pb-4 border-b border-[#0D337F]">
                            <div className="flex gap-4">
                                <span className="font-label-md text-secondary border-b border-secondary pb-1 cursor-pointer">전체</span>
                                <span className="font-label-md text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">멘토링</span>
                                <span className="font-label-md text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">팀프로젝트</span>
                            </div>
                            <div className="relative w-64">
                                <input className="w-full bg-transparent border-b border-[#0D337F] focus:border-secondary focus:border-b-2 py-1 outline-none font-body-md text-sm transition-all pb-1 pl-1 pr-8 placeholder:text-outline-variant" placeholder="Search discussions..." type="text"/>
                                <span className="material-symbols-outlined absolute right-1 top-1 text-on-surface-variant text-[18px]">search</span>
                            </div>
                        </div>
                        {/* Post Items */}
                        <div className="flex flex-col">
                            {/* Item 1 */}
                            <article className="py-6 border-b border-[#C5A880] group cursor-pointer hover:bg-surface-bright transition-colors -mx-4 px-4">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-2 py-1 bg-surface-container-high text-on-surface font-label-md text-[10px] uppercase tracking-wider">팀프로젝트</span>
                                            <span className="text-on-surface-variant text-sm">2 hours ago</span>
                                        </div>
                                        <h3 className="font-headline-md text-headline-md text-primary mb-2 group-hover:text-[#1455B7] transition-colors">2024학년도 1학기 컴퓨터공학부 졸업작품 팀원 모집 (웹/앱 개발)</h3>
                                        <p className="text-on-surface-variant text-sm line-clamp-2">프론트엔드 1명, 백엔드 1명 모집합니다. React와 Spring Boot 기반으로 개발 예정이며, 매주 화요일 오프라인 미팅 가능하신 분 우대합니다.</p>
                                    </div>
                                    <div className="hidden sm:flex flex-col items-end text-sm text-outline">
                                        <div className="flex items-center gap-1 mb-1"><span className="material-symbols-outlined text-[16px]">visibility</span> 142</div>
                                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat_bubble</span> 5</div>
                                    </div>
                                </div>
                            </article>
                            {/* Item 2 */}
                            <article className="py-6 border-b border-[#C5A880] group cursor-pointer hover:bg-surface-bright transition-colors -mx-4 px-4">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-2 py-1 bg-primary-container text-on-primary-container font-label-md text-[10px] uppercase tracking-wider">멘토링</span>
                                            <span className="text-on-surface-variant text-sm">Yesterday</span>
                                        </div>
                                        <h3 className="font-headline-md text-headline-md text-primary mb-2 group-hover:text-[#1455B7] transition-colors">[신입생 필독] 전공 기초 과목 튜터링 안내 (C언어, 자료구조)</h3>
                                        <p className="text-on-surface-variant text-sm line-clamp-2">선배들이 직접 진행하는 전공 튜터링 프로그램 신청이 시작되었습니다. 기초가 부족한 신입생 여러분들의 많은 참여 바랍니다.</p>
                                    </div>
                                    <div className="hidden sm:flex flex-col items-end text-sm text-outline">
                                        <div className="flex items-center gap-1 mb-1"><span className="material-symbols-outlined text-[16px]">visibility</span> 358</div>
                                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat_bubble</span> 12</div>
                                    </div>
                                </div>
                            </article>
                            {/* Item 3 */}
                            <article className="py-6 border-b border-[#C5A880] group cursor-pointer hover:bg-surface-bright transition-colors -mx-4 px-4">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-2 py-1 bg-surface-container-high text-on-surface font-label-md text-[10px] uppercase tracking-wider">일반</span>
                                            <span className="text-on-surface-variant text-sm">May 14, 2024</span>
                                        </div>
                                        <h3 className="font-headline-md text-headline-md text-primary mb-2 group-hover:text-[#1455B7] transition-colors">제 2도서관 열람실 노트북 사용 관련 건의사항</h3>
                                        <p className="text-on-surface-variant text-sm line-clamp-2">노트북 타이핑 소음으로 인한 불편사항이 지속적으로 접수되고 있습니다. 노트북 전용석 확대 배치 및 에티켓 캠페인을 건의합니다.</p>
                                    </div>
                                    <div className="hidden sm:flex flex-col items-end text-sm text-outline">
                                        <div className="flex items-center gap-1 mb-1"><span className="material-symbols-outlined text-[16px]">visibility</span> 89</div>
                                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat_bubble</span> 2</div>
                                    </div>
                                </div>
                            </article>
                        </div>
                        {/* Pagination */}
                        <div className="flex justify-center items-center gap-4 mt-8 font-label-md">
                            <button className="text-outline hover:text-primary transition-colors disabled:opacity-50" disabled="">← Prev</button>
                            <div className="flex gap-2">
                                <span className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-sm">1</span>
                                <span className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant cursor-pointer rounded-sm transition-colors">2</span>
                                <span className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant cursor-pointer rounded-sm transition-colors">3</span>
                            </div>
                            <button className="text-outline hover:text-primary transition-colors">Next →</button>
                        </div>
                    </div>
                    {/* Marginalia / Sidebar (4 columns) */}
                    <div className="lg:col-span-4 flex flex-col gap-8">
                        {/* Notice Card */}
                        <div className="border border-[#C5A880] p-6 bg-surface-container-lowest relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-tertiary-fixed opacity-20 transform rotate-45 translate-x-8 -translate-y-8"></div>
                            <h4 className="font-headline-md text-[18px] text-primary border-b border-[#0D337F] pb-2 mb-4">"자주 묻는 질문 (Q&A)"</h4>
                            <ul className="flex flex-col gap-3 font-body-md text-sm"><li className="flex gap-2 items-start">
                                <span className="material-symbols-outlined text-[#C5A880] text-[16px] mt-[2px]">help</span>
                                <a className="hover:text-secondary hover:underline line-clamp-2" href="#">'መ샤강신챵 변강 기간은 앤제간가요?</a>
                            </li>
                            <li className="flex gap-2 items-start">
                                <span className="material-symbols-outlined text-[#C5A880] text-[16px] mt-[2px]">help</span>
                                <a className="hover:text-secondary hover:underline line-clamp-2" href="#">'상재ᄀ 즈ᄆ꼉새 발그븐 어디사ᄅ 하나요?</a>
                            </li>
                            <li className="flex gap-2 items-start">
                                <span className="material-symbols-outlined text-[#C5A880] text-[16px] mt-[2px]">help</span>
                                <a className="hover:text-secondary hover:underline line-clamp-2" href="#">'장하ᄀ그ᄒ신챵 사류 제ᄀ출 방버ᄇ 아내</a>
                            </li></ul>
                        </div>
                        {/* Quick Links / Actions */}
                        <div className="bg-primary text-on-primary p-6">
                            <h4 className="font-headline-md text-[18px] text-tertiary-fixed mb-4">Quick Links</h4>
                            <div className="flex flex-col gap-4">
                                <a className="flex justify-between items-center border border-on-primary/30 p-3 hover:bg-[#1455B7] transition-colors group" href="#">
                                    <span className="font-label-md tracking-wider">중앙도서관</span>
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                                <a className="flex justify-between items-center border border-on-primary/30 p-3 hover:bg-[#1455B7] transition-colors group" href="#">
                                    <span className="font-label-md tracking-wider">종합정보시스템</span>
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Community;
