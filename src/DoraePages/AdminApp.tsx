import React, { useState, useEffect } from 'react';
import { LogOut, ArrowLeft as BackIcon } from 'lucide-react';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminPage } from './AdminPage';
import { adminLogout } from './api';
import type { LoginResponse } from './types';
import { DoraeModal } from '../components/Dorae/check';

type PageType = 'admin-login' | 'admin-dashboard';

const AdminApp: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<PageType>('admin-login');
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    // 初始化：检查管理员登录状态
    useEffect(() => {
        const savedAdminUser = localStorage.getItem('admin_user');
        const savedToken = localStorage.getItem('doraemon_token');

        if (savedAdminUser && savedToken) {
            try {
                const adminUser = JSON.parse(savedAdminUser);
                if (adminUser.role === 'admin') {
                    setCurrentPage('admin-dashboard');
                }
            } catch (err) {
                console.error('Parse admin user error:', err);
                localStorage.removeItem('admin_user');
                localStorage.removeItem('doraemon_token');
            }
        }
    }, []);

    const handleAdminLogin = (loginResponse: LoginResponse) => {
        setCurrentPage('admin-dashboard');
    };

    const handleLogout = async () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = async () => {
        try {
            await adminLogout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('doraemon_token');
            localStorage.removeItem('admin_user');
            setCurrentPage('admin-login');
        }
    };

    const handleBackToHome = () => {
        window.location.href = '/me/Doraemon';
    };

    return (
        <>
            {/* 如果未登录显示登录页面 - 独立全屏 */}
            {currentPage === 'admin-login' && <AdminLoginPage onLogin={handleAdminLogin} />}

            {/* 已登录显示管理员页面 */}
            {currentPage === 'admin-dashboard' && (
                <div className="min-h-screen bg-gray-50">
                    {/* 顶部导航栏 */}
                    <header className="bg-white shadow-md sticky top-0 z-50 border-b-2 border-gray-100">
                        <div className="max-w-7xl mx-auto px-6 py-4">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={handleBackToHome}
                                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        <BackIcon size={20} />
                                        返回首页
                                    </button>
                                    <div>
                                        <h1 className="text-xl font-bold text-gray-800">
                                            道具管理系统
                                        </h1>
                                        <p className="text-xs text-gray-400">管理员控制台</p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="bg-red-50 hover:bg-red-100 text-red-500 p-2.5 rounded-full transition-colors flex items-center gap-2"
                                    title="退出登录"
                                >
                                    <LogOut size={18} />
                                    <span className="hidden sm:inline text-sm">退出登录</span>
                                </button>
                            </div>
                        </div>
                    </header>

                    {/* 主内容区 */}
                    <main>
                        <AdminPage />
                    </main>
                </div>
            )}

            {/* 退出登录确认弹窗 */}
            <DoraeModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                title="确认退出"
                message="确定要退出管理员登录吗？退出后需要重新登录才能访问管理功能。"
                type="confirm"
                onConfirm={confirmLogout}
                confirmText="确定退出"
                cancelText="取消"
            />
        </>
    );
};

export default AdminApp;