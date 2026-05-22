import React, { useState } from 'react';

const courseList = [
  { id: 1, code: 'CS101', name: '컴퓨터공학 입문', credits: 3 },
  { id: 2, code: 'SW201', name: '소프트웨어 설계', credits: 3 },
  { id: 3, code: 'DB301', name: '데이터베이스', credits: 3 },
];

const CourseRegistration = () => {
  const [selectedCourses, setSelectedCourses] = useState([]);

  const toggleCourse = (courseId) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  const handleSubmit = () => {
    alert(`선택된 과목: ${selectedCourses.map(id => courseList.find(c => c.id === id).name).join(', ')}`);
  };

  return (
    <section className="space-y-6 py-12">
      <h3 className="font-serif font-bold text-2xl text-[#0D337F] tracking-wide">수강신청</h3>
      <p className="text-gray-600">과목을 선택하여 수강신청할 수 있는 프로토타입입니다.</p>

      <ul className="mt-6 space-y-3">
        {courseList.map(course => (
          <li key={course.id} className="flex items-center gap-4">
            <input
              type="checkbox"
              id={`course_${course.id}`}
              checked={selectedCourses.includes(course.id)}
              onChange={() => toggleCourse(course.id)}
              className="cursor-pointer"
            />
            <label htmlFor={`course_${course.id}`} className="cursor-pointer">
              {course.code} - {course.name} ({course.credits}학점)
            </label>
          </li>
        ))}
      </ul>

      <button
        onClick={handleSubmit}
        className="mt-6 px-5 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
      >
        수강신청 제출
      </button>
    </section>
  );
};

export default CourseRegistration;
