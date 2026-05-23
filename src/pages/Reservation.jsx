// [claude-haiku-4-5] GNB, Footer, useState 제거 - 순수 컨텐츠만

import React from 'react';
import '../css/pages/reservation.css'

const Reservation = () => {
    return (
        <div className="flex flex-1 max-w-screen-2xl mx-auto w-full relative z-10 pt-20">
            {/* SideNavBar */}
            <aside className="hidden md:flex flex-col h-[calc(100vh-80px)] w-64 border-r border-outline-variant sticky top-20 pt-8 shrink-0 z-60">
                <div className="px-6 mb-8">
                    <h2 className="font-headline-md text-headline-md text-primary mb-1">시설 카테고리</h2>
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">FACILITY CATEGORY</p>
                </div>
                <nav className="flex flex-col gap-2">
                    <a className="flex items-center gap-3 text-secondary dark:text-secondary-fixed-dim border-l-4 border-secondary pl-4 py-3 font-bold bg-surface-bright font-label-md text-label-md transition-transform duration-200" href="#">
                        <span className="material-symbols-outlined">business_center</span>
                        <span>창업지원단</span>
                    </a>
                    <a className="flex items-center gap-3 text-on-surface-variant dark:text-outline-variant pl-4 py-3 font-label-md text-label-md hover:bg-surface-container-highest dark:hover:bg-surface-container-high transition-colors" href="#">
                        <span className="material-symbols-outlined">school</span>
                        <span>학생처</span>
                    </a>
                    <a className="flex items-center gap-3 text-on-surface-variant dark:text-outline-variant pl-4 py-3 font-label-md text-label-md hover:bg-surface-container-highest dark:hover:bg-surface-container-high transition-colors" href="#">
                        <span className="material-symbols-outlined">account_balance</span>
                        <span>소속 학과</span>
                    </a>
                    <a className="flex items-center gap-3 text-on-surface-variant dark:text-outline-variant pl-4 py-3 font-label-md text-label-md hover:bg-surface-container-highest dark:hover:bg-surface-container-high transition-colors" href="#">
                        <span className="material-symbols-outlined">sports_soccer</span>
                        <span>풋살장</span>
                    </a>
                </nav>
            </aside>
            {/* Main Content Area */}
            <main className="flex-1 px-4 md:px-12 py-12 flex flex-col gap-12 ">
                {/* Hero Header */}
                <div className="mb-12">
                    <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">시설예약</h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">캠퍼스 내 주요 시설을 편리하게 예약하고 이용하세요.</p>
                    <div className="gold-divider mt-8 w-50"></div>
                </div>
                {/* Content Area: 창업지원단 */}
                <div className="space-y-8">
                    <h3 className="font-headline-md text-headline-md text-on-surface">창업지원단 공간</h3>
                    {/* Facility Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Card 1 */}
                        <div className="border border-[#C5A880] bg-surface-container-lowest p-6 flex flex-col justify-between h-full">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="font-headline-md text-headline-md text-primary">코워킹 스페이스</h4>
                                    <span className="bg-primary-fixed text-on-primary-fixed font-label-md text-label-md px-3 py-1 rounded-full border border-primary">예약 가능</span>
                                </div>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-6">다양한 팀이 함께 아이디어를 나누고 작업할 수 있는 오픈 스페이스입니다.</p>
                                <ul className="space-y-2 mb-8 font-body-md text-body-md">
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">groups</span>
                                        <span>수용 인원: 20명</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">wifi</span>
                                        <span>구비 시설: 초고속 와이파이, 화이트보드, 공용 복합기</span>
                                    </li>
                                </ul>
                            </div>
                            <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 hover:bg-secondary transition-colors duration-300">예약하기</button>
                        </div>
                        {/* Card 2 - Reserved */}
                        <div className="border border-[#C5A880] bg-surface-container-lowest p-6 flex flex-col justify-between h-full opacity-80">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="font-headline-md text-headline-md text-primary">회의실 A</h4>
                                    <span className="bg-surface-variant text-on-surface-variant font-label-md text-label-md px-3 py-1 rounded-full border border-outline">예약 완료</span>
                                </div>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-6">소규모 팀 회의 및 프레젠테이션 연습에 적합한 독립된 회의 공간입니다.</p>
                                <ul className="space-y-2 mb-8 font-body-md text-body-md">
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">groups</span>
                                        <span>수용 인원: 6명</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">tv</span>
                                        <span>구비 시설: 대형 모니터, HDMI 케이블, 화이트보드</span>
                                    </li>
                                </ul>
                            </div>
                            <button className="w-full bg-surface-variant text-on-surface-variant font-label-md text-label-md py-3 cursor-not-allowed">다음 가능 시간 확인</button>
                        </div>
                        {/* Card 3 */}
                        <div className="border border-[#C5A880] bg-surface-container-lowest p-6 flex flex-col justify-between h-full">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="font-headline-md text-headline-md text-primary">세미나실</h4>
                                    <span className="bg-primary-fixed text-on-primary-fixed font-label-md text-label-md px-3 py-1 rounded-full border border-primary">예약 가능</span>
                                </div>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-6">특강, 워크숍, 대규모 발표를 위한 계단식 또는 평면 세미나 공간입니다.</p>
                                <ul className="space-y-2 mb-8 font-body-md text-body-md">
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">groups</span>
                                        <span>수용 인원: 40명</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-on-surface-variant">
                                        <span className="material-symbols-outlined text-outline text-sm">videocam</span>
                                        <span>구비 시설: 빔 프로젝터, 음향 장비, 단상</span>
                                    </li>
                                </ul>
                            </div>
                            <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 hover:bg-secondary transition-colors duration-300">예약하기</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Reservation;