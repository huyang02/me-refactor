import React, { useState, type FormEvent } from 'react';
import { Sparkles, LogIn } from 'lucide-react';
import { login } from './api';
import type { User } from './types';
import doraemonLoginImage from '@/assets/Doraepicture/Login.png';

interface LoginPageProps {
    onLogin: (user: User, token: string) => void;
}

const DoraemonHead = ({ size = "lg" }: { size?: "md" | "lg" }) => {
    const sizeClasses = size === "lg" ? "w-56 h-56" : "w-24 h-24";

    return (
        <div className={`${sizeClasses} mx-auto flex items-center justify-center -my-4`}>
            <img
                src={doraemonLoginImage}
                alt="Doraemon"
                className="w-full h-full object-contain drop-shadow-2xl scale-125"
            />
        </div>
    );
};

const Bell = () => (
    <div className="w-10 h-10 rounded-full bg-[#F4D03F] border-2 border-black relative flex items-center justify-center shadow-md mx-auto my-3">
        <div className="w-full h-[2px] bg-black absolute top-[30%]"></div>
        <div className="w-2 h-2 rounded-full bg-black mt-1"></div>
        <div className="w-[2px] h-3 bg-black absolute bottom-0"></div>
    </div>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!username.trim()) return;

        setIsLoading(true);
        setError('');

        try {
            const response = await login(username.trim());
            if (response.code === 200) {
                localStorage.setItem('doraemon_token', response.data.token);
                localStorage.setItem('doraemon_user', JSON.stringify(response.data.user));
                onLogin(response.data.user, response.data.token);
            } else {
                setError(response.message || '登录失败，请重试');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('网络错误，请检查连接后重试');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center p-6 lg:p-0">
            <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border-4 border-black">

                {/* 左侧品牌区域 (仅桌面端显示) */}
                <div className="hidden lg:flex lg:w-1/2 bg-[#0096E1] p-12 flex-col items-center justify-center relative overflow-hidden text-white">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute w-96 h-96 border-[60px] border-white rounded-full -top-20 -left-20 animate-spin-slow"></div>
                        <div className="absolute w-96 h-96 border-[60px] border-white rounded-full -bottom-20 -right-20 animate-spin-slow"></div>
                    </div>

                    <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                        <DoraemonHead size="lg" />
                    </div>

                    <h2 className="text-4xl font-black mt-8 mb-4 tracking-tight text-center">
                        欢迎回来！
                    </h2>
                    <p className="text-blue-100 text-center text-lg max-w-xs leading-relaxed">
                        无论遇到什么烦恼，哆啦A梦的百宝袋里总有一个道具能帮到你。
                    </p>
                </div>

                {/* 右侧登录区域 */}
                <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center relative bg-white">
                    {/* 移动端显示的头部 (桌面端隐藏) */}
                    <div className="lg:hidden flex flex-col items-center mb-8">
                        <DoraemonHead size="lg" />
                        <Bell />
                    </div>

                    <div className="text-center lg:text-left mb-8">
                        <h1 className="text-3xl font-black text-[#0096E1] mb-2 tracking-tight">
                            解忧百宝袋
                        </h1>
                        <p className="text-gray-500 text-sm flex items-center justify-center lg:justify-start gap-2">
                            <span>Designed by</span>
                            <Sparkles size={14} className="text-yellow-400" />
                            <span className="font-semibold">Huyang</span>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                你的名字
                            </label>
                            <input
                                type="text"
                                placeholder="例如: 大雄"
                                className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg focus:border-[#0096E1] focus:ring-4 focus:ring-blue-50 focus:outline-none transition-all"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-3 text-center animate-shake">
                                <p className="text-red-600 text-sm font-medium">{error}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading || !username.trim()}
                            className="w-full bg-[#D91E18] text-white font-bold py-4 rounded-xl shadow-[0_4px_0_rgb(150,0,0)] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#c01a15]"
                        >
                            {isLoading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    <span>登录中...</span>
                                </>
                            ) : (
                                <>
                                    <LogIn size={20} />
                                    <span>打开抽屉</span>
                                </>
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-xs text-gray-400">
                        第一次使用会自动注册账号
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
