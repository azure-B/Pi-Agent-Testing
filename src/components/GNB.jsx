import React from 'react';
import logo from '../img/logo.jpg';

const GNB = ({ onMenuItemClick }) => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200">
      <div className="flex items-center">
        <img src={logo} alt="백석대학교 로고" className="h-10 w-auto mr-4" />
        <span className="text-xl font-normal text-gray-800 tracking-tight">백석대 학생 포털</span>
      </div>
      <div className="flex items-center space-x-6">
        <ul className="flex space-x-6 text-base font-medium text-gray-600">
          <li className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => onMenuItemClick('all')}>홈</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => onMenuItemClick('academic_admin')}>학사행정</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => onMenuItemClick('course_registration')}>수강신청</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => onMenuItemClick('community')}>커뮤니티</li>
        </ul>
        <button className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors">
          로그인
        </button>
      </div>
    </nav>
  );
};

export default GNB;
