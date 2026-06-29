import React from 'react';
import styled from 'styled-components';

interface GlowCardProps {
    children: React.ReactNode;
    className?: string;
}

const GlowCard: React.FC<GlowCardProps> = ({ children, className = '' }) => {
    return (
        <StyledWrapper className={className}>
            <div className="card">
                <div className="blob" />
                <div className="bg">
                    {children}
                </div>
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .card {
    position: relative;
    width: 100%;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 8px 8px 24px #bebebe, -8px -8px 24px #ffffff;
    padding: 6px;
  }

  .blob {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 50%;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #0096E1 0%, #00B4D8 25%, #0077B6 50%, #0096E1 75%, #00A8E8 100%);
    opacity: 0.8;
    filter: blur(35px) brightness(1.2);
    animation: blob-bounce 5s infinite ease-in-out;
    pointer-events: none;
  }

  .bg {
    position: relative;
    z-index: 2;
    background: rgba(255, 255, 255, .9);
    backdrop-filter: blur(16px);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, .8);
    padding: 1.25rem;
  }

  @keyframes blob-bounce {
    0% {
      transform: translate(-100%, -100%) translate3d(0, 0, 0);
    }

    25% {
      transform: translate(-100%, -100%) translate3d(100%, 0, 0);
    }

    50% {
      transform: translate(-100%, -100%) translate3d(100%, 100%, 0);
    }

    75% {
      transform: translate(-100%, -100%) translate3d(0, 100%, 0);
    }

    100% {
      transform: translate(-100%, -100%) translate3d(0, 0, 0);
    }
  }
`;

export default GlowCard;
