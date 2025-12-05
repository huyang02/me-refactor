import React, { useState } from 'react';
import styled from 'styled-components';
import { adminLogin } from './api';
import type { LoginResponse, ApiResponse } from './types';

import AdminLoginBg from '../assets/Doraepicture/AdminLogin.png';

// Styled Components
const StyledWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url(${AdminLoginBg}) center/cover no-repeat;
  padding: 20px;
  position: fixed;
  top: 0;
  left: 0;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(8px);
    z-index: 1;
  }

  > * {
    position: relative;
    z-index: 2;
  }

  .form {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 30px;
    background: rgba(0, 119, 190, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 10px;
    overflow: hidden;
    perspective: 1000px;
    transform-style: preserve-3d;
    transform: rotateX(-10deg);
    transition: all 0.3s ease-in-out;
    box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
    animation: form-animation 0.5s ease-in-out;
    max-width: 350px;
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  @keyframes form-animation {
    from {
      transform: rotateX(-30deg);
      opacity: 0;
    }

    to {
      transform: rotateX(0deg);
      opacity: 1;
    }
  }

  .form:hover {
    transform: rotateX(-5deg) scale(1.02);
  }

  .input {
    padding: 12px;
    border-radius: 6px;
    background-color: rgba(255, 255, 255, 0.1);
    transition: border-color 0.3s ease-in-out, background-color 0.3s ease-in-out, transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
    transform-style: preserve-3d;
    backface-visibility: hidden;
    color: rgb(255, 255, 255);
    border: 2px solid rgba(59, 141, 242, 0.8);
    box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
    font-size: 14px;
  }

  .input::placeholder {
    color: rgba(255, 255, 255, 0.8);
  }

  .input:hover,
  .input:focus {
    border-color: rgba(255, 255, 255, 0.8);
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(1.05) rotateY(20deg);
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.3);
    outline: none;
  }

  button {
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    background-color: rgba(59, 141, 242, 0.8);
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transform-style: preserve-3d;
    backface-visibility: hidden;
    transform: rotateX(-10deg);
    transition: all 0.3s ease-in-out;
    box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
  }

  button:hover:not(:disabled) {
    background-color: rgba(0, 119, 190, 0.9);
    font-size: 17px;
    transform: scale(1.05) rotateY(20deg) rotateX(10deg);
    box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FormTitle = styled.h2`
  color: white;
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 16px 0;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.95);
  font-size: 14px;
  text-align: center;
  margin: 0 0 20px 0;
  line-height: 1.5;
`;

const Footer = styled.div`
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
`;

const FooterText = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  text-align: center;
  margin: 0;
  line-height: 1.5;
`;


interface AdminLoginPageProps {
    onLogin?: (user: LoginResponse) => void;
}

export function AdminLoginPage({ onLogin }: AdminLoginPageProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // 防止页面滚动
    React.useEffect(() => {
        // 保存原始的overflow设置
        const originalOverflow = document.body.style.overflow;
        const originalPosition = document.body.style.position;

        // 禁用滚动
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = '0';
        document.body.style.left = '0';
        document.body.style.width = '100%';
        document.body.style.height = '100%';

        // 组件卸载时恢复原始设置
        return () => {
            document.body.style.overflow = originalOverflow;
            document.body.style.position = originalPosition;
        };
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 使用专门的管理员登录接口
            const response: ApiResponse<LoginResponse> = await adminLogin(username, password);

            if (response.code === 200) {
                // 登录成功，保存管理员专用token
                localStorage.setItem('admin_token', response.data.token);
                localStorage.setItem('admin_user', JSON.stringify(response.data.user));
                // 调用回调函数
                if (onLogin) {
                    onLogin(response.data);
                }
            } else {
                alert(response.message || '登录失败');
            }
        } catch (error) {
            console.error('登录失败:', error);
            alert('登录失败，请检查用户名和密码');
        } finally {
            setLoading(false);
        }
    };

    const handleBackToHome = () => {
        window.location.href = '/me/Doraemon';
    };

    return (
        <StyledWrapper>
            <form className="form" onSubmit={handleLogin}>
                <FormTitle>道具管理员登录</FormTitle>

                <input
                    className="input"
                    type="text"
                    required
                    value={username}
                    onChange={(e: any) => setUsername(e.target.value)}
                    placeholder="管理员用户名"
                />
                <input
                    className="input"
                    type="password"
                    required
                    value={password}
                    onChange={(e: any) => setPassword(e.target.value)}
                    placeholder="密码"
                />
                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? '登录中...' : '登录'}
                </button>

                <Footer>
                    <FooterText>
                        如有问题请联系小哆啦<br />
                        系统管理员专用登录入口
                    </FooterText>
                    <button
                        type="button"
                        onClick={handleBackToHome}
                        style={{
                            marginTop: '20px',
                            padding: '8px 16px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            borderRadius: '6px',
                            color: 'rgba(255, 255, 255, 0.9)',
                            cursor: 'pointer',
                            fontSize: '14px',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e: any) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                        }}
                        onMouseOut={(e: any) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                        }}
                    >
                        ← 返回首页
                    </button>
                </Footer>
            </form>
        </StyledWrapper>
    );
}