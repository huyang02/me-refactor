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
        const savedAdminToken = localStorage.getItem('admin_token');

        if (savedAdminUser && savedAdminToken) {
            try {
                const adminUser = JSON.parse(savedAdminUser);
                if (adminUser.role === 'admin') {
                    setCurrentPage('admin-dashboard');
                }
            } catch (err) {
                console.error('Parse admin user error:', err);
                localStorage.removeItem('admin_user');
                localStorage.removeItem('admin_token');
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
            // 只清除管理员相关的数据，保留普通用户的登录状态
            localStorage.removeItem('admin_token');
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
                <AdminPage onLogout={handleLogout} />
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