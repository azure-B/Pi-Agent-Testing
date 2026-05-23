import React from 'react';
import '../css/pages/Dashboard.css'; // Import page-specific CSS

// Ensure necessary CSS is imported globally or here if page-specific
// import './css/pages/Dashboard.css'; // Assuming there might be a specific CSS file for Dashboard

const Dashboard = () => {
    return (
        <main className="flex-grow px-margin-mobile md:px-margin-desktop py-12 flex flex-col gap-20 z-10 relative pt-20">
            {/* Row 1: Full-Width Welcome (Asymmetric) */}
            <section className="grid-editorial">
                <div className="col-span-primary flex flex-col justify-center">
                    <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary-container mb-4">Welcome, 김백석</h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant border-l-2 border-primary-container pl-4">
                        202612345<br/>
                        컴퓨터공학부 / 소프트웨어 전공
                    </p>
                </div>
                <div className="col-span-marginalia border border-gold p-8 bg-surface-container-lowest/80 backdrop-blur-sm">
                    <h2 className="font-headline-md text-headline-md text-primary-container mb-6 border-b border-gold pb-2">학적 및 성적 요약</h2>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-end border-b border-surface-variant pb-2">
                            <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">평점평균</span>
                            <span className="font-headline-md text-headline-md text-primary-container">4.25 <span className="text-body-md text-outline">/ 4.5</span></span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">이수학점</span>
                            <span className="font-headline-md text-headline-md text-primary-container">95 <span className="text-body-md text-outline">/ 140</span></span>
                        </div>
                    </div>
                </div>
            </section>
            {/* Row 2: Asymmetric Split (Campus Notices vs Scholarships) */}
            <section className="grid-editorial border-t border-gold pt-12">
                {/* Left: Notices & Timeline */}
                <div className="col-span-primary">
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container mb-8">Campus Digest</h2>
                    <div className="flex flex-col gap-6">
                        <article className="border-b border-surface-variant pb-6">
                            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">중요 공지</span>
                            <h3 className="font-headline-md text-headline-md text-on-background mb-2">2026학년도 1학기 수강신청 일정 안내</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">수강신청 기간은 2월 10일부터 2월 14일까지입니다. 전공 필수 과목을 우선적으로 확인하시기 바랍니다.</p>
                        </article>
                        <article className="border-b border-surface-variant pb-6">
                            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">시설 현황</span>
                            <h3 className="font-headline-md text-headline-md text-on-background mb-4">스터디룸 예약 현황</h3>
                            {/* Simple text-based timeline */}
                            <div className="flex flex-col gap-2 border-l border-gold pl-4">
                                <div className="flex gap-4 items-center">
                                    <span className="font-label-md text-label-md w-16 text-outline">09:00</span>
                                    <span className="font-body-md text-body-md text-on-background">도서관 스터디룸 A (사용중)</span>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <span className="font-label-md text-label-md w-16 text-outline">11:00</span>
                                    <span className="font-body-md text-body-md text-primary-container font-bold">IT센터 랩실 3 (예약가능)</span>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <span className="font-label-md text-label-md w-16 text-outline">14:00</span>
                                    <span className="font-body-md text-body-md text-on-background">학생회관 동아리실 C (예약됨)</span>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
                {/* Right: Scholarships (Marginalia) */}
                <div className="col-span-marginalia border-l border-gold pl-8 md:pl-12">
                    <h2 className="font-headline-md text-headline-md text-primary-container mb-8">학생 광장</h2>
                    {/* Tabs for Board Categories */}
                    <div className="flex gap-6 border-b border-surface-variant mb-6 pb-2 font-label-md text-label-md uppercase tracking-widest">
                        <span className="text-secondary border-b-2 border-tertiary-container pb-2 cursor-pointer">장학 공고</span>
                        <span className="text-outline hover:text-secondary cursor-pointer transition-colors">커뮤니티</span>
                        <span className="text-outline hover:text-secondary cursor-pointer transition-colors">과사무실 공지</span>
                    </div>
                    <ul className="flex flex-col gap-6">
                        <li className="pb-4 border-b border-surface-variant">
                            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-1 block">[장학공고]</span>
                            <h4 className="font-headline-md text-headline-md text-on-background mb-1">2026학년도 1학기 백석 사랑 장학금</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">학업 성적이 우수한 학생을 위한 장학금 안내입니다.</p>
                        </li>
                        <li className="pb-4 border-b border-surface-variant">
                            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-1 block">[커뮤니티]</span>
                            <h4 className="font-headline-md text-headline-md text-on-background mb-1">제2회 백석 대학생 창업 아이디어 챌린지</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">창업 아이디어 경진대회. 최대 500만원 지원.</p>
                        </li>
                        <li className="pb-4 border-b border-surface-variant">
                            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-1 block">[과사무실 공지]</span>
                            <h4 className="font-headline-md text-headline-md text-on-background mb-1">2026학년도 1학기 과사무실 국가 장학금 신청</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant">과사무실 고지 사항: 국가장학금 신청 기간 및 방법 가이드.</p>
                        </li>
                    </ul>
                </div>
            </section>
            {/* Row 3: Credit & Enrollment Status */}
            <section className="border-t border-primary-container pt-12">
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container mb-8 text-center md:text-left">학점 및 수강 현황</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Credit Breakdown */}
                    <div>
                        <h3 className="font-headline-md text-headline-md text-on-background mb-6 pb-2 border-b border-gold">이수 학점 현황</h3>
                        <div className="flex flex-col gap-6">
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">전공 필수/선택</span>
                                    <span className="font-body-md text-body-md text-primary-container font-bold">54 <span className="text-outline font-normal">/ 66</span></span>
                                </div>
                                <div className="w-full bg-surface-variant rounded-full h-2">
                                    <div className="bg-primary-container h-2 rounded-full" style={{ width: '81%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">교양 필수/선택</span>
                                    <span className="font-body-md text-body-md text-primary-container font-bold">32 <span className="text-outline font-normal">/ 40</span></span>
                                </div>
                                <div className="w-full bg-surface-variant rounded-full h-2">
                                    <div className="bg-secondary h-2 rounded-full" style={{ width: '80%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">일반 선택</span>
                                    <span className="font-body-md text-body-md text-primary-container font-bold">9 <span className="text-outline font-normal">/ 34</span></span>
                                </div>
                                <div className="w-full bg-surface-variant rounded-full h-2">
                                    <div className="bg-tertiary-container h-2 rounded-full" style={{ width: '26%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Current Enrollment */}
                    <div>
                        <h3 className="font-headline-md text-headline-md text-on-background mb-6 pb-2 border-b border-gold">이번 학기 수강 과목</h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex justify-between items-center pb-4 border-b border-surface-variant">
                                <div>
                                    <span className="font-label-md text-label-md text-secondary block mb-1">전공필수 • 3학점</span>
                                    <span className="font-body-lg text-body-lg text-on-background font-bold">소프트웨어공학</span>
                                </div>
                                <span className="px-3 py-1 bg-surface-container text-on-surface font-label-md text-label-md rounded-full">수강중</span>
                            </li>
                            <li className="flex justify-between items-center pb-4 border-b border-surface-variant">
                                <div>
                                    <span className="font-label-md text-label-md text-secondary block mb-1">전공선택 • 3학점</span>
                                    <span className="font-body-lg text-body-lg text-on-background font-bold">인공지능기초</span>
                                </div>
                                <span className="px-3 py-1 bg-surface-container text-on-surface font-label-md text-label-md rounded-full">수강중</span>
                            </li>
                            <li className="flex justify-between items-center pb-4 border-b border-surface-variant">
                                <div>
                                    <span className="font-label-md text-label-md text-tertiary-container block mb-1">교양필수 • 2학점</span>
                                    <span className="font-body-lg text-body-lg text-on-background font-bold">기독교의 이해</span>
                                </div>
                                <span className="px-3 py-1 bg-surface-container text-on-surface font-label-md text-label-md rounded-full">수강중</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Dashboard;
