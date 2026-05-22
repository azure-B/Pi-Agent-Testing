/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bu: {
          deep: '#0D337F',      // 백석 시그니처 딥 네이비 (메인)
          cobalt: '#1455B7',    // 백석 에너제틱 코발트 블루 (포인트/액티브)
          sky: '#348FE2',       // 백석 하이라이트 스카이 블루 (강조/뱃지)
          light: '#F0F4FA',     // 아카데믹 백그라운드 (연한 블루그레이)
          card: '#FFFFFF',      // 카드 영역용 백색
          textDark: '#1A2332',  // 텍스트 검은색
          textMuted: '#5C6B82', // 텍스트 회색
        }
      },
      backgroundImage: {
        // 백석대학교 심볼 마크에서 차용해온 시그니처 블루 삼색 그라데이션
        'bu-gradient': 'linear-gradient(135deg, #0D337F 0%, #1455B7 50%, #348FE2 100%)',
        'bu-sky-gradient': 'linear-gradient(135deg, #1455B7 0%, #348FE2 100%)',
      },
      fontFamily: {
        serif: ['Georgia', 'Pretendard Serif', 'serif'], // 세련된 아카데믹 세리프 서체
        sans: ['Pretendard', 'Inter', 'sans-serif'],     // 본문 고딕
      },
      boxShadow: {
        'bu-shadow': '0 10px 30px -10px rgba(13, 51, 127, 0.12), 0 1px 3px rgba(0, 0, 0, 0.02)',
      }
    }
  },
  plugins: [],
}
