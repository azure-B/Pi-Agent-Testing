import React, { useEffect, useRef } from 'react';
import '../css/login.css';

const Login = () => {
    const cardRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!cardRef.current) return;
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            cardRef.current.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        };

        const handleMouseLeave = () => {
            if (cardRef.current) {
                cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
            }
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();
        const username = event.target.username.value;
        const password = event.target.password.value;
        console.log('Login attempt:', username, password);
        // Handle login logic here
    };

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#f7fafc] font-['Hanken_Grotesk'] antialiased">
            <main className="flex-grow flex items-center justify-center px-margin-mobile md:px-0 py-20 relative overflow-hidden">
                {/* Editorial Background Element */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10 opacity-50"></div>
                <div className="absolute left-10 top-20 text-[200px] font-display-lg text-surface-variant/20 select-none pointer-events-none">BU</div>
                
                {/* Login Card */}
                <div 
                    ref={cardRef}
                    className="login-card w-full max-w-[440px] p-10 md:p-12 relative z-10 transition-all duration-500 hover:shadow-lg bg-white"
                >
                    <div className="flex flex-col items-center text-center">
                        {/* Branding */}
                        <img 
                            alt="Baekseok University Logo" 
                            className="w-24 h-24 mb-8 object-contain" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBYcDD0AjvT94JsvLfCmER1oM1ox1_R8a7WXJYj_3x_BvfN7F_NmHGSaCG9evKrPURy2gcvqe3jH7hLz9xXfbKCrNov1fKPb3aAlXf7Bq08sXAIzg3a4zP0nOaQEHEs93zbFlxDZC7tvII5Gv7k5GYczMHTRTxkNIRGy5Z1eqh2-_u8D2XbO24jJtcHRorjRxU7seiuSOjTi8PCfiaP070T6-tVXCY8SyV8bLVsnq0puqi-jKLAioVcz5YHZnCUsAeRxyyn98Dlw"
                        />
                        <h1 className="font-headline-md text-headline-md text-primary mb-2">백석 학생 허브</h1>
                        
                        {/* Editorial Detail: 1px Gold Line */}
                        <div className="w-16 h-[1px] bg-decoration-gold mb-4"></div>
                        <p className="font-body-md text-body-md text-on-surface-variant mb-10 leading-relaxed">
                            학술적 우수성과 학생 중심의 디지털 경험
                        </p>
                        
                        <form className="w-full space-y-8" onSubmit={handleSubmit}>
                            {/* Input: Student ID */}
                            <div className="relative w-full group">
                                <label className="block text-left font-label-md text-label-md text-primary uppercase tracking-widest mb-2 transition-colors group-focus-within:text-secondary">
                                    학번 (STUDENT ID)
                                </label>
                                <input 
                                    id="username"
                                    name="username"
                                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary py-3 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0 focus:border-b-2" 
                                    placeholder="학번을 입력하세요" 
                                    type="text"
                                    required
                                />
                            </div>
                            
                            {/* Input: Password */}
                            <div className="relative w-full group">
                                <label className="block text-left font-label-md text-label-md text-primary uppercase tracking-widest mb-2 transition-colors group-focus-within:text-secondary">
                                    비밀번호 (PASSWORD)
                                </label>
                                <input 
                                    id="password"
                                    name="password"
                                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary py-3 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0 focus:border-b-2" 
                                    placeholder="비밀번호를 입력하세요" 
                                    type="password"
                                    required
                                />
                            </div>
                            
                            {/* Action: Login Button */}
                            <button 
                                className="w-full bg-primary text-on-primary font-label-md text-label-md py-5 tracking-widest uppercase hover:bg-secondary active:opacity-70 transition-all duration-300 transform hover:-translate-y-1" 
                                type="submit"
                            >
                                로그인
                            </button>
                        </form>
                        
                        {/* Links */}
                        <div className="mt-10 flex items-center justify-center space-x-6">
                            <a className="font-label-md text-label-md text-outline hover:text-primary transition-colors border-b border-transparent hover:border-decoration-gold pb-1" href="#/forgot">
                                아이디/비밀번호 찾기
                            </a>
                            <span className="w-[1px] h-3 bg-outline-variant"></span>
                            <a className="font-label-md text-label-md text-outline hover:text-primary transition-colors border-b border-transparent hover:border-decoration-gold pb-1" href="#/guide">
                                신입생 가이드
                            </a>
                        </div>
                    </div>
                    
                    {/* Marginalia (Asymmetric Grid Detail) */}
                    <div className="hidden lg:block absolute -right-48 top-1/2 -translate-y-1/2 w-40 text-left">
                        <p className="font-label-md text-label-md text-decoration-gold uppercase mb-2 tracking-tighter">Security Notice</p>
                        <p className="font-body-md text-[12px] text-on-surface-variant leading-tight">
                            공용 PC 사용 시 개인정보 보호를 위해 사용 후 반드시 로그아웃 해주시기 바랍니다.
                        </p>
                    </div>
                </div>
            </main>
        
        </div>
    );
};

export default Login;
