import React from 'react';
import '../css/pages/profile.css'; // Import the CSS file
function Profile() {
  return (
    <main className="flex-1 overflow-y-auto w-full px-margin-mobile md:px-margin-desktop py-8 md:py-16">
      <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-[280px_1fr] gap-12">
        {/* Left Sidebar Navigation */}
        <aside className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">마이페이지 메뉴</h2>
            <nav className="flex flex-col border-l border-outline-variant">
              <a className="py-3 px-6 -ml-px border-l-2 border-primary-container text-primary-container font-label-md bg-surface-container-low transition-colors" href="#">졸업 요건 현황</a>
              <a className="py-3 px-6 -ml-px border-l-2 border-transparent text-on-surface-variant font-label-md hover:text-primary transition-colors hover:bg-surface-container-low" href="#">전체 성적 조회</a>
              <a className="py-3 px-6 -ml-px border-l-2 border-transparent text-on-surface-variant font-label-md hover:text-primary transition-colors hover:bg-surface-container-low" href="#">학적 변동 신청</a>
              <a className="py-3 px-6 -ml-px border-l-2 border-transparent text-on-surface-variant font-label-md hover:text-primary transition-colors hover:bg-surface-container-low" href="#">장학금 수혜 내역</a>
              <a className="py-3 px-6 -ml-px border-l-2 border-transparent text-on-surface-variant font-label-md hover:text-primary transition-colors hover:bg-surface-container-low" href="#">개인정보 수정</a>
            </nav>
          </div>
        </aside>
        {/* Right Content Area */}
        <div className="flex flex-col gap-12">
          {/* Hero Section */}
          <header className="border-b border-[#C5A880] pb-6">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container tracking-tight mb-2">User Profile - Graduation Readiness</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Academic Status for 김백석 (202612345)</p>
          </header>
          {/* Existing Layout Content Starts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-column-gap">
            {/* Primary Details (7 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-12">
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="border-t border-[#C5A880] pt-4">
                  <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Total Credits</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary">120</span>
                    <span className="font-body-md text-body-md text-outline">Required</span>
                  </div>
                </div>
                <div className="border-t border-[#C5A880] pt-4">
                  <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-1">Avg. GPA</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary">1.5</span>
                    <span className="font-body-md text-body-md text-outline">Required minimum</span>
                  </div>
                </div>
              </section>
              <section>
                <h2 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-4">
                  전공 <span className="text-on-tertiary-container text-sm font-body-md">54학점</span>
                  <div className="h-px bg-outline-variant flex-1 ml-4"></div>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="border border-outline-variant p-4">
                    <div className="font-label-md text-label-md text-on-surface-variant mb-2">기초 (Basic)</div>
                    <div className="font-headline-md text-headline-md text-primary">6 <span className="text-sm text-outline font-body-md">학점</span></div>
                  </div>
                  <div className="border border-outline-variant p-4">
                    <div className="font-label-md text-label-md text-on-surface-variant mb-2">핵심 (Core)</div>
                    <div className="font-headline-md text-headline-md text-primary">6 <span className="text-sm text-outline font-body-md">학점</span></div>
                  </div>
                  <div className="border border-outline-variant p-4">
                    <div className="font-label-md text-label-md text-on-surface-variant mb-2">심화 (Depth)</div>
                    <div className="font-headline-md text-headline-md text-primary">6 <span className="text-sm text-outline font-body-md">학점</span></div>
                  </div>
                  <div className="border border-outline-variant p-4">
                    <div className="font-label-md text-label-md text-on-surface-variant mb-2">응용 (Applied)</div>
                    <div className="font-headline-md text-headline-md text-primary">6 <span className="text-sm text-outline font-body-md">학점</span></div>
                  </div>
                </div>
              </section>
              <section className="mt-8">
                <h2 className="font-headline-md text-headline-md text-primary mb-6">교양영역 세부 현황</h2>
                <div className="overflow-x-auto border-t border-b border-primary-container">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-primary-container text-on-primary">
                        <th className="p-3 font-label-md text-label-md border-r border-primary-fixed-dim/30 w-12 text-center">No</th>
                        <th className="p-3 font-label-md text-label-md border-r border-primary-fixed-dim/30 text-center" colSpan={2}>교양영역</th>
                        <th className="p-3 font-label-md text-label-md border-r border-primary-fixed-dim/30 text-center" colSpan={2}>미수기준(최소)</th>
                        <th className="p-3 font-label-md text-label-md border-r border-primary-fixed-dim/30 text-center" colSpan={2}>취득학점</th>
                        <th className="p-3 font-label-md text-label-md text-center" colSpan={2}>부족학점</th>
                      </tr>
                      <tr className="bg-primary-container text-on-primary border-t border-primary-fixed-dim/30">
                        <th className="p-2 border-r border-primary-fixed-dim/30"></th>
                        <th className="p-2 border-r border-primary-fixed-dim/30"></th>
                        <th className="p-2 border-r border-primary-fixed-dim/30"></th>
                        <th className="p-2 font-body-md text-sm border-r border-primary-fixed-dim/30 text-center">과목</th>
                        <th className="p-2 font-body-md text-sm border-r border-primary-fixed-dim/30 text-center">학점</th>
                        <th className="p-2 font-body-md text-sm border-r border-primary-fixed-dim/30 text-center">과목</th>
                        <th className="p-2 font-body-md text-sm border-r border-primary-fixed-dim/30 text-center">학점</th>
                        <th className="p-2 font-body-md text-sm border-r border-primary-fixed-dim/30 text-center">과목</th>
                        <th className="p-2 font-body-md text-sm text-center">학점</th>
                      </tr>
                    </thead>
                    <tbody className="font-body-md text-body-md text-on-surface">
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">1</td>
                        <td className="p-3 border-r border-outline-variant/30 align-top" rowSpan={2}>백석</td>
                        <td className="p-3 border-r border-outline-variant/30">채플과섬김</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">8</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">4</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">4</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30 text-error">4</td>
                        <td className="p-3 text-center text-error">2</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 border-r border-outline-variant/30">사랑의실천</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">4</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">3</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">3</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center text-error">1</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">3</td>
                        <td className="p-3 border-r border-outline-variant/30 align-top" rowSpan={4}>기초</td>
                        <td className="p-3 border-r border-outline-variant/30">글로벌역량</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">6</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">3</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">6</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">4</td>
                        <td className="p-3 border-r border-outline-variant/30">정보통신</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">1</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 bg-surface-container-low hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">5</td>
                        <td className="p-3 border-r border-outline-variant/30">맞춤형글쓰기</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">1</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">6</td>
                        <td className="p-3 border-r border-outline-variant/30">과학과 토론</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">1</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">7</td>
                        <td className="p-3 border-r border-outline-variant/30 align-top" rowSpan={2}>심화</td>
                        <td className="p-3 border-r border-outline-variant/30 text-sm">
                          균형-인간문화<br />
                          균형-사회역사<br />
                          균형-자연과학<br />
                          균형-예술체육
                        </td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">6</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">7</td>
                        <td className="p-3 text-center border-r border-outline-variant/30 text-primary font-bold">15</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                      <tr className="border-b border-outline-variant/30 hover:bg-surface-variant/50 transition-colors">
                        <td className="p-3 text-center border-r border-outline-variant/30">8</td>
                        <td className="p-3 border-r border-outline-variant/30">사고와 문제해결</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">2</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">3</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">6</td>
                        <td className="p-3 text-center border-r border-outline-variant/30">0</td>
                        <td className="p-3 text-center">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
            {/* Secondary Marginalia (5 cols) */}
            <aside className="lg:col-span-4 flex flex-col gap-8 lg:pl-8 lg:border-l border-outline-variant">
              <div className="border border-[#C5A880] p-6 bg-surface-container-lowest">
                <h3 className="font-headline-md text-headline-md text-primary mb-4 pb-2 border-b border-[#C5A880]">GE Credits</h3>
                <div className="flex items-end justify-between">
                  <span className="font-display-lg-mobile text-display-lg-mobile text-primary">38</span>
                  <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wide">Required</span>
                </div>
                <p className="font-body-sm text-sm text-outline mt-4">General Education credits form the foundation of your academic journey, spanning arts, sciences, and humanities.</p>
              </div>
              <div className="pt-6 border-t border-outline-variant">
                <h4 className="font-label-md text-label-md text-primary mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg" data-icon="info">info</span> Graduation Policy Notice
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
                  Students must fulfill all major, core, and general education requirements as stipulated in their admission year curriculum.
                </p>
              </div>
              <div className="mt-4">
                <button className="w-full py-4 bg-primary text-white font-label-md text-label-md hover:bg-secondary transition-colors duration-200">
                  Download Official Transcript
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
export default Profile;