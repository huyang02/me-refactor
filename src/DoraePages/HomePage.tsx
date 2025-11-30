import React, { useState, type ChangeEvent } from 'react';
import { Sparkles } from 'lucide-react';
import { submitWorry } from './api';
import type { User, Gadget } from './types';
import yellowDoraemon from '@/assets/Doraepicture/yellow.png';
import { Loader } from '../components/Dorae/Loading';

interface HomePageProps {
    user: User;
    onWorrySubmitted: (gadget: Gadget, worry: string) => void;
    onUpdateUser: (updatedUser: Partial<User>) => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, onWorrySubmitted, onUpdateUser }) => {
    const [worryInput, setWorryInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [cardRotation, setCardRotation] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleSubmit = async () => {
        if (!worryInput.trim()) return;

        setIsLoading(true);
        setError('');

        try {
            const response = await submitWorry(worryInput.trim());
            if (response.code === 200) {
                // 提交成功，使用后端返回的最新铜锣烧数量
                console.log('后端返回的数据:', response.data);

                // 如果后端返回了最新的铜锣烧数量，直接更新状态
                if (response.data.userDorayakiCount !== undefined) {
                    onUpdateUser({ dorayakiCount: response.data.userDorayakiCount });
                    console.log('铜锣烧数量已更新:', response.data.userDorayakiCount);
                }

                onWorrySubmitted(response.data.gadget, worryInput);
                setWorryInput('');
            } else if (response.code === 4003) {
                // 铜锣烧不足的特殊处理
                setError(response.message || '铜锣烧不足，请先获取更多铜锣烧');
            } else {
                setError(response.message || '提交失败，请重试');
            }
        } catch (err) {
            console.error('Submit worry error:', err);
            setError('网络错误，请稍后重试');
        } finally {
            setIsLoading(false);
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -20;
        const rotateY = ((x - centerX) / centerX) * 20;

        setCardRotation({ x: rotateX, y: rotateY });
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setCardRotation({ x: 0, y: 0 });
        setIsHovering(false);
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* 左侧：欢迎区域 - 使用动态卡片效果 */}
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                    <div
                        className="relative w-full aspect-[4/3] max-w-sm mx-auto cursor-pointer"
                        style={{ perspective: '1000px' }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        {/* 主卡片 */}
                        <div
                            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400 via-sky-300 to-yellow-300 p-6 shadow-2xl flex flex-col items-center justify-center transition-all duration-150 ease-out"
                            style={{
                                transform: `rotateX(${cardRotation.x}deg) rotateY(${cardRotation.y}deg)`,
                                transformStyle: 'preserve-3d',
                                filter: isHovering ? 'brightness(1.1)' : 'brightness(1)',
                            }}
                        >
                            {/* 背景光晕 */}
                            <div
                                className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-400 via-sky-300 to-yellow-300 rounded-3xl blur-2xl transition-opacity duration-200"
                                style={{ opacity: isHovering ? 0.8 : 0.3 }}
                            ></div>

                            {/* 哆啦A梦头像 */}
                            <div className="mb-4 transform transition-transform duration-300 hover:scale-110" style={{ transform: 'translateZ(50px)' }}>
                                <img
                                    src={yellowDoraemon}
                                    alt="Doraemon"
                                    className="w-24 h-24 object-contain drop-shadow-2xl"
                                />
                            </div>

                            {/* 欢迎文字 */}
                            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border-2 border-black relative w-full" style={{ transform: 'translateZ(30px)' }}>
                                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t-2 border-l-2 border-black rotate-45"></div>
                                <p className="text-[#0096E1] font-bold text-base leading-relaxed text-center">
                                    {user.nickname}君，今天遇到什么不开心的事了吗？
                                </p>
                                <p className="text-gray-400 text-xs mt-2 text-center">
                                    随时都可以告诉我哦！
                                </p>
                            </div>

                            {/* 提示文字 (hover时消失) */}
                            <p
                                className="absolute bottom-3 left-4 right-4 text-white font-bold text-xs text-center transition-opacity duration-300"
                                style={{
                                    opacity: isHovering ? 0 : 1,
                                    transform: 'translateZ(20px)'
                                }}
                            >
                                ✨ 移动鼠标试试
                            </p>
                        </div>
                    </div>
                </div>

                {/* 右侧：输入区域 */}
                <div className="lg:col-span-8">
                    <div className="bg-white/60 backdrop-blur-md rounded-2xl p-8 lg:p-10 shadow-xl border border-blue-200 hover:border-blue-400 transition-all duration-500 hover:scale-[1.02]">
                        <label className="text-sm font-bold text-gray-600 mb-4 block uppercase tracking-wide flex items-center gap-2">
                            <Sparkles size={16} className="text-yellow-400" />
                            告诉哆啦A梦你的烦恼
                        </label>

                        <textarea
                            className="w-full h-64 border-2 border-blue-100 rounded-2xl p-6 text-lg focus:border-[#0096E1] focus:ring-4 focus:ring-blue-50 focus:outline-none resize-none transition-all shadow-inner bg-white/80 backdrop-blur-sm hover:bg-white/90"
                            placeholder="例如：被胖虎欺负了，不想去学校...&#10;&#10;或者：考试考砸了，不想被妈妈知道...&#10;&#10;哆啦A梦会从百宝袋里拿出道具帮你解决！"
                            value={worryInput}
                            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setWorryInput(e.target.value)}
                            disabled={isLoading}
                        />

                        {error && (
                            <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-xl p-3 text-center animate-pulse">
                                <p className="text-red-600 text-sm font-medium">{error}</p>
                            </div>
                        )}

                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8">
                            <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                                <p className="text-sm text-gray-500 flex items-center gap-2">
                                    <span>💡</span>
                                    <span>消耗 1 个铜锣烧</span>
                                </p>
                                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                                    <span className="text-sm">🥞</span>
                                    <span className="text-sm font-bold text-[#D91E18]">
                                        {user.dorayakiCount}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={!worryInput.trim() || isLoading}
                                className={`w-full md:w-auto px-10 py-4 rounded-full font-black text-xl shadow-lg flex items-center justify-center gap-3 transition-all transform
                        ${worryInput.trim() && !isLoading
                                        ? 'bg-[#0096E1] text-white shadow-blue-300 hover:scale-105 active:scale-95 hover:shadow-xl'
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader />
                                        <span>召唤中...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={24} />
                                        <span>召唤道具！</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
