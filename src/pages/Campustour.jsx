import React from 'react';

const Campustour = () => {
    return (
        <main className="max-w-[1440px] mx-auto px-margin-desktop pb-24">
            {/* Hero Section */}
            <header className="py-16">
                <h1 className="font-display-lg text-6xl text-primary mb-6">캠퍼스 투어</h1>
                <p className="font-body-lg text-sm text-on-surface-variant max-w-3xl mb-8">백석인들이 추천하는 학교 주변 맛집과 모임 장소를 지도로 확인해 보세요.</p>
                <div className="w-full border-b border-tertiary decoration-gold"></div>
            </header>

            {/* Asymmetric Grid Layout */}
            <div className="grid sm:grid-cols-12 gap-column-gap items-start">
                {/* Main Content (8 cols) */}
                <div className="md:col-span-8 flex flex-col gap-12">
                    {/* Map Container */}
                    <div className="relative w-full h-[500px] border border-outline-variant bg-surface-container-high rounded-lg overflow-hidden group">
                        <img
                            alt="Baekseok University Area Map"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                            data-alt="A highly detailed, modern top-down map interface showing a university campus area. The aesthetic is clean, professional, and minimal, styled like an embedded digital map. The palette features soft greys, subtle blues for water or routes, and small refined markers indicating locations. The lighting is bright and even, reinforcing the academic and structured editorial design style."
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi35ZLbDTivvQF1MGQzM8uU9Mh1uoMn6CZ0C2d-PULx_q1WnQCRXM-JoyNkZpK3buYuI4Z5dU8fcMMGyJ1WB2EwBFqzSg6-eCeMCrWdghJ-O_jcWCVuonFS_sg3tw_kzzDkQX_C-xazYu9ps9se-NIUuFTOnAM7g3ImS8hvdz9U6Rf_01VfR2kufAzgJAl4x3jdcS8d7Mj38GCIgU3bCi9AYHg0w4Lbq83a6iyiO4oCgUtRRPySmoOy78vcEBQYKF0FlwSq8HP5Q"
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span
                                className="material-symbols-outlined text-primary text-5xl"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                                location_on
                            </span>
                        </div>
                    </div>

                    {/* Recommended Places */}
                    <section>
                        <h2 className="font-headline-md text-3xl text-primary mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-gold">star</span>
                            금주의 추천 장소
                        </h2>
                        <div className="border-t border-tertiary decoration-gold mb-6"></div>
                        <div className="grid grid-cols-1 gap-6">
                            {/* List Item 1 */}
                            <div className="flex items-start gap-4 p-4 border border-outline-variant hover:border-primary transition-colors bg-surface">
                                <div className="w-24 h-24 bg-surface-container-highest shrink-0">
                                    <img
                                        alt="Korean Food Bowl"
                                        className="w-full h-full object-cover"
                                        data-alt="A beautifully styled flat-lay photograph of a traditional Korean hot pot meal (뚝배기). The lighting is bright and natural, highlighting the rich colors of the food. The composition is clean and modern, fitting the minimalist editorial brand style. Soft shadows and a clean background enhance the premium academic aesthetic."
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD57vhM_KZbpohe66abNe-T5kmzzyDRqIbG0VX3ki3ha9zqV7WYoX-YkAmIUtToMs51Jsgq2VYauDut5SSqzMJdLT8NKKdwU7WvVmLF8R8tCPOkMTmLoNJiGlOom_6CCtlpqG0pFb0e5d7x4JPvAilMrGKuqLv2b07nV7TFdZGcArrTy0vplCZmVMJ22SGvc6Caz2jF2sqFz5HHXxdMN7rawMIKDWAZARhlscuKhFc6wXLpPvIGiLdG0HSzv0J5WjyDtOuYqYIxpg"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="font-label-md text-xs text-tertiary uppercase tracking-widest mb-1 block">한식</span>
                                    <h3 className="font-headline-md text-xl text-primary mb-2">안서동 뚝배기</h3>
                                    <p className="font-body-md text-on-surface-variant text-sm">든든한 한 끼가 필요할 때 가장 먼저 생각나는 곳. 제육볶음이 특히 인기 있습니다.</p>
                                </div>
                            </div>
                            {/* List Item 2 */}
                            <div className="flex items-start gap-4 p-4 border border-outline-variant hover:border-primary transition-colors bg-surface">
                                <div className="w-24 h-24 bg-surface-container-highest shrink-0">
                                    <img
                                        alt="Cafe Desserts"
                                        className="w-full h-full object-cover"
                                        data-alt="A modern, high-end photograph of a café table featuring delicate desserts and a perfectly poured latte. The scene is bathed in soft, diffused light, creating a serene and inviting atmosphere. The clean lines of the tableware and minimalist background align perfectly with the sophisticated editorial design system."
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA93iLiXqSs48pWSmoHKt_JXIayta6IPt91bL-HnXW_jKCXfvQTYvQUFyYTNCwp-IthF8esgRJ0PeXMKyuwGH906LgQc80rUBYFl48UCF4KPTliZKst5hPH0FERFFgy9RyOpqEN8AODT716f8IO3wl9036rVGi81HLTu212fgFpj03g1OhGEKOklJ63XSil-vSqEQE7tNFnFKkGfR_pzo8EsLCMNiLp7tvLPYiulwD_1Zw8_OjJCzg09vgG1ZR5pJG9D7kzRASYSA"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="font-label-md text-xs text-tertiary uppercase tracking-widest mb-1 block">디저트</span>
                                    <h3 className="font-headline-md text-xl text-primary mb-2">카페 리브르</h3>
                                    <p className="font-body-md text-on-surface-variant text-sm">과제하기 좋은 조용한 분위기와 직접 구운 휘낭시에가 매력적인 공간입니다.</p>
                                </div>
                            </div>
                            {/* List Item 3 */}
                            <div className="flex items-start gap-4 p-4 border border-outline-variant hover:border-primary transition-colors bg-surface">
                                <div className="w-24 h-24 bg-surface-container-highest shrink-0">
                                    <img
                                        alt="Study Room"
                                        className="w-full h-full object-cover"
                                        data-alt="A bright, minimalist study room interior. The photograph emphasizes clean architectural lines, modern wooden furniture, and abundant natural light flooding through large windows. The mood is focused and academic, perfectly reflecting the prestige and clarity of the university's design identity."
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm1HHvM1Vy8E45BIVpQ1GjZsKGiKvqkwiCY1PCbRLkKVfkYEAOGQ2aR6uky1vejb33-bEgFhHeqhdrnF8Omex65flc7gCG8OpNFhFC5Thbk4tY_-OrGpjnidivwj1VT-TBOfQc3bCJIn9YiHAy2kXSd85oLmW_dh9Al4MSoOQxifl0LtXoQ-EaV9Ou4fXV3Ie7B-lmtJgZiVp39-f_9vmM2j8lBNzFTDPUApwLeNb85gVnxYV83uphGWe4MbY3N8izansbAMrVTw"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="font-label-md text-xs text-tertiary uppercase tracking-widest mb-1 block">모임</span>
                                    <h3 className="font-headline-md text-xl text-primary mb-2">정문 스터디룸</h3>
                                    <p className="font-body-md text-on-surface-variant text-sm">팀 프로젝트 모임에 최적화된 공간. 대형 모니터와 화이트보드가 완비되어 있습니다.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar (4 cols) */}
                <aside className="md:col-span-4 flex flex-col gap-8 bg-surface-container-low p-6 border-l border-outline-variant h-full">
                    {/* Category Filter */}
                    <div>
                        <h3 className="font-headline-md text-headline-md text-primary mb-4">카테고리 필터</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="px-4 py-2 border border-primary text-primary font-label-md text-sm hover:bg-primary hover:text-on-primary transition-colors">맛집</button>
                            <button className="px-4 py-2 border border-outline-variant text-on-surface-variant font-label-md text-sm hover:border-primary transition-colors">카페</button>
                            <button className="px-4 py-2 border border-outline-variant text-on-surface-variant font-label-md text-sm hover:border-primary transition-colors">모임 공간</button>
                            <button className="px-4 py-2 border border-outline-variant text-on-surface-variant font-label-md text-sm hover:border-primary transition-colors">편의시설</button>
                        </div>
                    </div>
                    <div className="border-b border-tertiary decoration-gold my-2"></div>

                    {/* Popular Places Ranking */}
                    <div>
                        <h3 className="font-headline-md text-3xl text-primary mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-gold">trending_up</span>
                            실시간 인기 장소
                        </h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <span className="font-display-lg text-xl text-gold w-8">1</span>
                                <div className="flex-1 border-b border-outline-variant pb-2 group-hover:border-primary transition-colors">
                                    <p className="font-body-lg text-primary">할머니 손칼국수</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <span className="font-display-lg text-3xl text-outline-variant w-8 group-hover:text-gold transition-colors">2</span>
                                <div className="flex-1 border-b border-outline-variant pb-2 group-hover:border-primary transition-colors">
                                    <p className="font-body-lg text-primary">블루포트</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <span className="font-display-lg text-3xl text-outline-variant w-8 group-hover:text-gold transition-colors">3</span>
                                <div className="flex-1 border-b border-outline-variant pb-2 group-hover:border-primary transition-colors">
                                    <p className="font-body-lg text-primary">안서동 치킨</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Promotional Marginalia */}
                    <div className="mt-8 pt-8 border-t border-outline-variant">
                        <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-2">Notice</p>
                        <p className="font-body-md text-sm text-primary">새로운 맛집을 발견하셨나요? 학생광장 게시판에 리뷰를 남겨주시면 매월 추첨을 통해 식권을 드립니다.</p>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Campustour;
