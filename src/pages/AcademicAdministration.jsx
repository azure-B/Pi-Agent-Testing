import React from 'react';

const AcademicAdministration = () => {
  return (
    <section className="space-y-6 py-12">
      <h3 className="font-serif font-bold text-2xl text-[#0D337F] tracking-wide">학사행정</h3>
      <p className="text-gray-600">학사 행정 주요 정보 및 신청 기능을 담은 프로토타입 페이지입니다.</p>
      {/* 예: 학사 일정, 휴학, 복학 신청 등 기본 UI 구성 가능 */}
      <div className="mt-8 space-y-4">
        <h4 className="font-semibold text-lg">학사 일정</h4>
        <ul className="list-disc list-inside text-gray-700">
          <li>2026-06-05: 1학기 중간고사 기간</li>
          <li>2026-07-15: 1학기 종강</li>
          <li>2026-08-20: 여름방학 시작</li>
        </ul>
      </div>
    </section>
  );
};

export default AcademicAdministration;
