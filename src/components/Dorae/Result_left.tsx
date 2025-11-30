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
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 20px 20px 60px #bebebe, -20px -20px 60px #ffffff;
    padding: 10px;
  }

  .blob {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 50%;
    width: 250px;
    height: 250px;
    border-radius: 50%;
    background-color: #0096E1;
    opacity: 0.7;
    filter: blur(50px);
    animation: blob-bounce 5s infinite ease;
    pointer-events: none;
  }

  .bg {
    position: relative;
    z-index: 2;
    background: rgba(255, 255, 255, .85);
    backdrop-filter: blur(24px);
    border-radius: 18px;
    border: 2px solid white;
    padding: 2rem;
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
