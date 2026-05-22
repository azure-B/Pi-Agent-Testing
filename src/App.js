import React, { useState } from 'react';
import GNB from './components/GNB';

// Mock Data
const userProfile = {
  name: '김백석',
  id: '202612345',
  dept: '컴퓨터공학부',
  major: '소프트웨어 전공',
  gpa: '4.25 / 4.5',
  credits: '95 / 140학점',
};

const scholarships = [
  { id: 1, title: '2026학년도 1학기 우수 성적 장학금 지원 안내', type: '교내', benefit: '등록금 100% 면제', dday: 'D-3' },
  { id: 2, title: '제2회 백석 대학생 창업 아이디어 챌린지 및 경진대회', type: '학술대회', benefit: '총상금 500만원 및 사업화 지원', dday: 'D-7' },
  { id: 3, title: '한국장학재단 이공계 우수학생 국가장학금 신청공고', type: '교외', benefit: '학기당 250만원 지원', dday: 'D-14' },
];

const departments = [
  { name: '기독교학부', link: 'https://community.bu.ac.kr/cfcu/index.do' },
  { name: '사회복지학부', link: 'https://community.bu.ac.kr/welfare/index.do' },
  { name: '경찰학부', link: 'https://community.bu.ac.kr/lawpublic/index.do' },
  { name: '컴퓨터공학부', link: 'https://community.bu.ac.kr/info/index.do', isMyMajor: true },
  { name: '디자인영상학부', link: 'https://community.bu.ac.kr/design/index.do' },
  { name: '첨단IT학부', link: 'https://community.bu.ac.kr/smartit/index.do' },
  { name: '관광학부', link: 'https://community.bu.ac.kr/tourism/index.do' },
  { name: '어문학부', link: 'https://community.bu.ac.kr/language/index.do' },
];

const rooms = [
  { id: '자유관 401호', seats: 40, status: '사용 가능', bookings: ['09:00~11:00 수강', '14:00~16:00 학생 예약완료'] },
  { id: '본부동 103호', seats: 60, status: '사용 가능', bookings: ['11:00~13:00 수강'] },
  { id: '조형관 205호', seats: 30, status: '예약 완료', bookings: ['09:00~18:00 정기연습'] },
];

function App() {
  const [activeSection, setActiveSection] = useState('all'); // 'all', 'scholarship', 'department', 'booking', 'academic_admin', 'course_registration', 'community'
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingForm, setBookingForm] = useState({ roomId: '', purpose: '', date: '', time: '' });

  return (
    <div className="min-h-screen bg-[#FCFCFA] font-sans antialiased text-[#1A2332] pb-24">
      <GNB onMenuItemClick={setActiveSection} />

      {/* 3. Main Workspace Grid */}
      <div className="max-w-7xl mx-auto px-12 mt-10 space-y-12">
        
        {/* ==================== ROW 1: WELCOME & REGISTRY (Yale Full-Width Banner style) ==================== */}
        {(activeSection === 'all' || activeSection === 'dashboard') && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center border-b border-[#0D337F]/10 pb-10">
            {/* Left Column (Editorial Greeting) */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-[10px] text-[#C5A880] font-extrabold tracking-widest uppercase font-serif">환영합니다</p>
              <h2 className="text-4xl font-serif font-black tracking-tight text-[#0D337F] leading-tight">
                재학생 {userProfile.name} 학우님, 반갑습니다.
              </h2>
              <p className="text-sm text-gray-500 font-serif leading-relaxed max-w-xl">
                재학생 여러분, 환영합니다! 학술 공고, 장학 정보, 그리고 캠퍼스 시설 예약을 통합 지원하는 재학생 전용 학적 관리 허브입니다.
              </p>
            </div>

            {/* Right Column (Minimalist Registry Card with fine gold borders) */}
            <div className="bg-[#FAF9F6] border-2 border-[#0D337F]/15 p-6 rounded-none relative">
              <div className="absolute top-1 left-1 right-1 bottom-1 border border-[#0D337F]/5 pointer-events-none"></div>
              <div className="border-b border-[#0D337F]/10 pb-3 mb-4">
                <p className="text-[9px] text-[#C5A880] font-extrabold tracking-widest uppercase font-serif">학생 등록 정보</p>
                <h4 className="font-serif font-bold text-sm text-[#0D337F] mt-0.5">{userProfile.dept}</h4>
              </div>
              <div className="space-y-2 text-xs font-serif text-gray-700">
                <div className="flex justify-between border-b border-gray-200/50 pb-1"><span>학번 :</span> <span className="font-bold text-[#0D337F]">{userProfile.id}</span></div>
                <div className="flex justify-between border-b border-gray-200/50 pb-1"><span>전공 :</span> <span className="font-bold text-[#0D337F]">{userProfile.major}</span></div>
                <div className="flex justify-between border-b border-gray-200/50 pb-1"><span>평점평균 (GPA) :</span> <span className="font-bold text-[#0D337F]">{userProfile.gpa}</span></div>
                <div className="flex justify-between"><span>취득 학점 :</span> <span className="font-bold text-[#0D337F]">{userProfile.credits}</span></div>
              </div>
            </div>
          </section>
        )}

        {/* ==================== ROW 2: CAMPUS NOTICES & SCHOLARSHIPS (Asymmetric Two-Column) ==================== */}
        {(activeSection === 'all' || activeSection === 'scholarship') && (
          <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 border-b border-[#0D337F]/10 pb-12">
            {/* Left 60%: Campus Notices & Time Table Grid */}
            <div className="lg:col-span-3 space-y-6">
              <div className="border-b border-[#0D337F]/15 pb-2 flex justify-between items-end">
                <h3 className="font-serif font-bold text-base text-[#0D337F] tracking-wide">캠퍼스 공지 및 시간표</h3>
                <span className="text-[9px] text-[#C5A880] font-bold uppercase font-serif tracking-widest">2026년 5월 21일</span>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-6 pb-4 border-b border-gray-150">
                  <div className="text-center w-20 border-r border-gray-200 pr-4 shrink-0">
                    <p className="text-[9px] font-extrabold text-gray-400 font-serif uppercase">1-2교시</p>
                    <p className="text-sm font-bold font-serif text-[#0D337F] mt-1">09:00 - 11:00</p>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-serif font-bold text-[#1A2332] text-sm">소프트웨어 공학 및 실습 (컴퓨터공학 학과 전공)</h5>
                    <p className="text-xs text-gray-500 font-serif">자유관 401호 (소프트웨어 실습 전용실)</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 pb-4 border-b border-gray-150">
                  <div className="text-center w-20 border-r border-gray-200 pr-4 shrink-0">
                    <p className="text-[9px] font-extrabold text-[#C5A880] font-serif uppercase">승인됨</p>
                    <p className="text-sm font-bold font-serif text-[#C5A880] mt-1">14:00 - 16:00</p>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-serif font-bold text-[#0D337F] text-sm">팀 프로젝트 자율 협업 및 소프트웨어 기능 테스트</h5>
                    <p className="text-xs text-[#C5A880] font-serif font-semibold">자유관 401호 학부생 대여 예약 완료 (컴공 조교 승인)</p>
                  </div>
                </div>
              </div>

              {activeSection === 'all' && (
                <button onClick={() => setActiveSection('booking')} className="text-[10px] font-bold text-[#0D337F] hover:text-[#1455B7] flex items-center gap-1.5 hover:underline tracking-widest uppercase font-serif pt-2">
                  강의실 배정 요청 <span>→</span>
                </button>
              )}
            </div>

            {/* Right 40%: Active Scholarships (Editorial News-feed style) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="border-b border-[#0D337F]/15 pb-2 flex justify-between items-end">
                <h3 className="font-serif font-bold text-base text-[#0D337F] tracking-wide">장학금 및 학자금</h3>
                <span className="text-[9px] text-gray-400 font-bold uppercase font-serif tracking-widest">활성 게시판</span>
              </div>

              <div className="space-y-6">
                {scholarships.map((item) => (
                  <div key={item.id} className="group flex flex-col gap-2 pb-4 border-b border-gray-150 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center">
                      <span className="border border-[#0D337F]/20 text-[#0D337F] font-serif text-[9px] px-2 py-0.5 uppercase tracking-wider font-semibold">
                        {item.type}
                      </span>
                      <span className="text-[10px] text-red-600 font-bold font-serif bg-red-50 px-2 py-0.5">{item.dday}</span>
                    </div>
                    <h4 className="font-serif font-bold text-[#1A2332] text-sm leading-snug group-hover:text-[#1455B7] transition cursor-pointer">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 font-serif">{item.benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ==================== ROW 3: ACADEMIC DIRECTORIES (Campus Map & Sitemap style) ==================== */}
        {(activeSection === 'all' || activeSection === 'department') && (
          <section className="space-y-6 border-b border-[#0D337F]/10 pb-12">
            <div className="border-b border-[#0D337F]/15 pb-2">
              <h3 className="font-serif font-bold text-base text-[#0D337F] tracking-wide">학부/학과 안내</h3>
              <p className="text-[11px] text-gray-400 font-serif mt-1">아래 각 학부/학과의 공식 포털 및 공지사항에 접속하세요.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {departments.map((dept, index) => (
                <a
                  key={index}
                  href={dept.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-5 border flex flex-col justify-between min-h-[120px] transition-all duration-150 hover:-translate-y-0.5 ${
                    dept.isMyMajor
                      ? 'border-[#0D337F] bg-[#FAF9F6]'
                      : 'border-gray-200 bg-white hover:border-[#0D337F]/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-lg">🏛️</span>
                      {dept.isMyMajor && (
                        <span className="text-[9px] font-serif font-bold text-[#C5A880] uppercase tracking-wider">나의 학과</span>
                      )}
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#0D337F]">{dept.name}</h4>
                  </div>
                  <span className="text-[10px] font-serif font-bold text-[#0D337F] hover:underline self-end tracking-widest uppercase mt-4">
                    포털 방문
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* ==================== ROW 4: INTERACTIVE FACILITY RESERVATIONS ==================== */}
        {(activeSection === 'all' || activeSection === 'booking') && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left 60%: Facility Availability Chart */}
            <div className="lg:col-span-2 space-y-6">
              <div className="border-b border-[#0D337F]/15 pb-2">
                <h3 className="font-serif font-bold text-base text-[#0D337F] tracking-wide">사용 가능한 교실 및 실습실</h3>
                <p className="text-[11px] text-gray-400 font-serif mt-1">배정된 학업 공간을 선택하여 시간별 점유 현황을 확인하세요.</p>
              </div>

              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => {
                      setSelectedRoom(room.id);
                      setBookingForm((prev) => ({ ...prev, roomId: room.id }));
                    }}
                    className={`p-5 border cursor-pointer transition-all duration-150 flex justify-between items-start ${
                      selectedRoom === room.id
                        ? 'border-[#0D337F] bg-[#FAF9F6]'
                        : 'border-gray-200 hover:border-[#0D337F]/30 bg-white'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h4 className="font-serif font-bold text-sm text-[#0D337F]">{room.id}</h4>
                        <span className="text-[9px] border border-gray-200 text-gray-400 font-bold px-1.5 py-0.5 font-serif">
                          정원: {room.seats}명
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[9px] font-extrabold text-[#C5A880] font-serif uppercase tracking-widest">예약 현황 :</p>
                        <div className="flex flex-wrap gap-1.5">
                          {room.bookings.map((booking, bIdx) => (
                            <p key={bIdx} className="text-[10px] font-serif font-medium text-gray-500 bg-gray-50 border border-gray-150 px-2.5 py-0.5">
                              {booking}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-serif px-2.5 py-1 font-bold ${
                        room.status === '사용 가능'
                          ? 'border border-green-200 text-green-700 bg-green-50/20'
                          : 'border border-red-200 text-red-700 bg-red-50/20'
                      }`}
                    >
                      {room.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 40%: Yale-Style Reservation Request Paper Form */}
            <div className="bg-[#FAF9F6] p-6 border border-gray-200 rounded-none shadow-sm flex flex-col justify-between relative">
              <div className="absolute top-1 left-1 right-1 bottom-1 border border-[#0D337F]/5 pointer-events-none"></div>
              
              <div className="relative z-10 space-y-4">
                <div className="border-b border-[#0D337F]/15 pb-2">
                  <h3 className="font-serif font-bold text-base text-[#0D337F]">예약 신청</h3>
                  <p className="text-[10px] text-gray-400 font-serif mt-0.5">아래에 공식적인 강의실 배정 요청 사항을 제출하세요.</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!bookingForm.roomId || !bookingForm.purpose || !bookingForm.date || !bookingForm.time) {
                      alert('모든 양식 항목을 작성해주세요.');
                      return;
                    }
                    alert(`[요청이 성공적으로 기록되었습니다]\n- 공간 : ${bookingForm.roomId}\n- 대상 날짜 : ${bookingForm.date}\n- 예상 시간 : ${bookingForm.time}\n\n귀하의 신청은 담당자 승인을 위해 기록되었습니다.`);
                    setBookingForm({ roomId: '', purpose: '', date: '', time: '' });
                    setSelectedRoom(null);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-[9px] font-bold text-[#C5A880] uppercase tracking-widest font-serif mb-1">대상 공간</label>
                    <input
                      type="text"
                      readOnly
                      placeholder="목록에서 강의실을 선택하세요."
                      value={bookingForm.roomId}
                      className="w-full text-xs p-3.5 border border-gray-200 rounded-none bg-gray-50 focus:outline-none cursor-not-allowed font-bold text-[#0D337F] font-serif"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-[#C5A880] uppercase tracking-widest font-serif mb-1">사용 목적 진술</label>
                    <textarea
                      placeholder="세부 사항을 기재해주세요 (예: 캡스톤 프로젝트 세미나 및 테스트)..."
                      value={bookingForm.purpose}
                      onChange={(e) => setBookingForm((prev) => ({ ...prev, purpose: e.target.value }))}
                      rows={3}
                      className="w-full text-xs p-3.5 border border-gray-200 rounded-none bg-white focus:outline-none focus:border-[#0D337F] font-serif"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold text-[#C5A880] uppercase tracking-widest font-serif mb-1">예상 날짜</label>
                      <input
                        type="date"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm((prev) => ({ ...prev, date: e.target.value }))}
                        className="w-full text-xs p-3 border border-gray-200 rounded-none bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[#C5A880] uppercase tracking-widest font-serif mb-1">시간 범위</label>
                      <input
                        type="text"
                        placeholder="예: 14:00 - 16:00"
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm((prev) => ({ ...prev, time: e.target.value }))}
                        className="w-full text-xs p-3 border border-gray-200 rounded-none bg-white focus:outline-none font-serif"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0D337F] hover:bg-[#1455B7] text-white text-[10px] uppercase font-bold tracking-widest font-serif transition-all"
                  >
                    승인 요청 제출
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

import AcademicAdministration from './pages/AcademicAdministration';
import CourseRegistration from './pages/CourseRegistration';
import Community from './pages/Community';

        {/* ==================== Dummy Sections for GNB Menu ==================== */}
        {activeSection === 'academic_admin' && <AcademicAdministration />}
        {activeSection === 'course_registration' && <CourseRegistration />}
        {activeSection === 'community' && <Community />}

      </div>
    </div>
  );
}

export default App;
