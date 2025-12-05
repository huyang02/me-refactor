import React, { useState, useEffect } from 'react';
import { LogOut, Home as HomeIcon, History, Grid, Sparkles, Settings } from 'lucide-react';
import LoginPage from './LoginPage';
import HomePage from './HomePage.tsx';
import HistoryPage from './HistoryPage';
import CollectionPage from './CollectionPage';
import ResultPage from './ResultPage';
import AdminApp from './AdminApp';
import { logout } from './api';
import { DoraeModal } from '../components/Dorae/check';
import type { User, Gadget } from './types';

type PageType = 'home' | 'history' | 'collection' | 'result' | 'admin';

const DoraemonApp: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [currentPage, setCurrentPage] = useState<PageType>('home');
    const [currentGadget, setCurrentGadget] = useState<Gadget | null>(null);
    const [currentWorry, setCurrentWorry] = useState<string>('');
    const [recordId, setRecordId] = useState<string>('');
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    // 初始化：检查本地存储
    useEffect(() => {
        const savedUser = localStorage.getItem('doraemon_user');
        const savedToken = localStorage.getItem('doraemon_token');
        if (savedUser && savedToken) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (err) {
                console.error('Parse user error:', err);
                localStorage.removeItem('doraemon_user');
                localStorage.removeItem('doraemon_token');
            }
        }
    }, []);

    const handleLogin = (newUser: User, _token: string) => {
        setUser(newUser);
        setCurrentPage('home');
    };

    const handleLogout = async () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = async () => {
        try {
            await logout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('doraemon_token');
            localStorage.removeItem('doraemon_user');
            setUser(null);
            setCurrentPage('home');
        }
    };

    const handleWorrySubmitted = (gadget: Gadget, worry: string, recId?: string) => {
        setCurrentGadget(gadget);
        setCurrentWorry(worry);
        setRecordId(recId || '');
        setCurrentPage('result');
    };

    const handleUpdateUser = (updatedUser: Partial<User>) => {
        if (!user) return;
        const newUser = { ...user, ...updatedUser };
        setUser(newUser);
        localStorage.setItem('doraemon_user', JSON.stringify(newUser));
        console.log('用户状态已更新:', newUser);
    };

    const handleBackHome = () => {
        setCurrentPage('home');
        setCurrentGadget(null);
        setCurrentWorry('');
    };

    const handleGoToAdmin = () => {
        setCurrentPage('admin');
    };

    const handleBackFromAdmin = () => {
        setCurrentPage('home');
    };

    // 未登录显示登录页面
    if (!user) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            {/* 顶部导航栏 */}
            <header className="bg-white shadow-md sticky top-0 z-50 border-b-2 border-gray-100">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        {/* Logo 区域 */}
                        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
                            <div className="w-12 h-12 bg-[#0096E1] rounded-full flex items-center justify-center border-2 border-black shadow-md transition-transform hover:scale-110">
                                <span className="text-2xl">🔵</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-black text-[#0096E1] tracking-tight">
                                    解忧百宝袋
                                </h1>
                                <p className="text-xs text-gray-400 flex items-center gap-1">
                                    <Sparkles size={10} className="text-yellow-400" />
                                    Designed by Young
                                </p>
                            </div>
                        </div>

                        {/* 桌面端导航链接 */}
                        <div className="hidden md:flex items-center gap-8">
                            <button
                                onClick={() => setCurrentPage('home')}
                                className={`flex items-center gap-2 font-bold transition-colors ${currentPage === 'home' ? 'text-[#0096E1]' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <HomeIcon size={20} />
                                首页
                            </button>
                            <button
                                onClick={() => setCurrentPage('history')}
                                className={`flex items-center gap-2 font-bold transition-colors ${currentPage === 'history' ? 'text-[#0096E1]' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <History size={20} />
                                回忆
                            </button>
                            <button
                                onClick={() => setCurrentPage('collection')}
                                className={`flex items-center gap-2 font-bold transition-colors ${currentPage === 'collection' ? 'text-[#0096E1]' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                <Grid size={20} />
                                图鉴
                            </button>
                            <button
                                onClick={handleGoToAdmin}
                                className={`flex items-center gap-2 font-bold transition-colors ${currentPage === 'admin' ? 'text-[#0096E1]' : 'text-gray-500 hover:text-gray-800'}`}
                                title="管理道具"
                            >
                                <Settings size={20} />
                                管理
                            </button>
                        </div>

                        {/* 用户信息 */}
                        <div className="flex items-center gap-4">
                            <div className="hidden lg:flex items-center gap-3 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
                                <span className="text-sm font-medium text-gray-700">
                                    {user.nickname}君
                                </span>
                                <div className="flex items-center gap-1 bg-white px-3 py-1 rounded-full">
                                    <span className="text-lg">🥞</span>
                                    <span className="text-sm font-bold text-[#D91E18]">
                                        {user.dorayakiCount}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="bg-red-50 hover:bg-red-100 text-red-500 p-2.5 rounded-full transition-colors"
                                title="退出登录"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* 主内容区 */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {currentPage === 'home' && (
                    <HomePage
                        user={user}
                        onWorrySubmitted={handleWorrySubmitted}
                        onUpdateUser={handleUpdateUser}
                        onGoToAdmin={handleGoToAdmin}
                    />
                )}
                {currentPage === 'history' && <HistoryPage />}
                {currentPage === 'collection' && <CollectionPage />}
                {currentPage === 'result' && currentGadget && (
                    <ResultPage
                        gadget={currentGadget}
                        worry={currentWorry}
                        recordId={recordId}
                        onBackHome={handleBackHome}
                        onUpdateUser={handleUpdateUser}
                    />
                )}
                {currentPage === 'admin' && (
                    <AdminApp />
                )}
            </main>

            {/* 底部导航栏 (仅移动端显示) */}
            {currentPage !== 'result' && currentPage !== 'admin' && (
                <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-100 shadow-lg z-50">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex justify-around items-center">
                            <button
                                onClick={() => setCurrentPage('home')}
                                className={`flex flex-col items-center gap-1 transition-all ${currentPage === 'home'
                                    ? 'text-[#0096E1] scale-110'
                                    : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                <HomeIcon size={24} strokeWidth={currentPage === 'home' ? 3 : 2} />
                                <span className="text-xs font-bold">首页</span>
                            </button>

                            <button
                                onClick={() => setCurrentPage('history')}
                                className={`flex flex-col items-center gap-1 transition-all ${currentPage === 'history'
                                    ? 'text-[#0096E1] scale-110'
                                    : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                <History size={24} strokeWidth={currentPage === 'history' ? 3 : 2} />
                                <span className="text-xs font-bold">回忆</span>
                            </button>

                            <button
                                onClick={() => setCurrentPage('collection')}
                                className={`flex flex-col items-center gap-1 transition-all ${currentPage === 'collection'
                                    ? 'text-[#0096E1] scale-110'
                                    : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                <Grid size={24} strokeWidth={currentPage === 'collection' ? 3 : 2} />
                                <span className="text-xs font-bold">图鉴</span>
                            </button>

                            <button
                                onClick={handleGoToAdmin}
                                className="flex flex-col items-center gap-1 transition-all text-gray-400 hover:text-gray-600"
                            >
                                <Settings size={24} strokeWidth={2} />
                                <span className="text-xs font-bold">管理</span>
                            </button>
                        </div>
                    </div>
                </nav>
            )}

            {/* 底部占位 (仅移动端显示) */}
            {currentPage !== 'result' && currentPage !== 'admin' && <div className="h-20 md:hidden"></div>}

            {/* 登出确认弹窗 */}
            <DoraeModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                title="确认退出"
                message="确定要退出登录吗？退出后需要重新登录才能使用哆啦A梦的百宝袋哦！"
                type="confirm"
                onConfirm={confirmLogout}
                confirmText="确定退出"
                cancelText="取消"
            />
        </div>
    );
};

export default DoraemonApp;
