import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { Edit3, Save, RotateCcw, X } from 'lucide-react';

interface UpdateWorryRecordProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newContent: string) => Promise<void>;
  originalContent: string;
  isLoading?: boolean;
}

const UpdateWorryRecord: React.FC<UpdateWorryRecordProps> = ({
  isOpen,
  onClose,
  onConfirm,
  originalContent,
  isLoading = false
}) => {
  const [content, setContent] = useState(originalContent);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      setContent(originalContent);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      }, 100);
    }
  }, [isOpen, originalContent]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleReset = () => {
    setContent(originalContent);
  };

  const handleConfirm = async () => {
    if (content.trim() === originalContent.trim()) {
      onClose();
      return;
    }
    await onConfirm(content.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleConfirm();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const hasChanges = content.trim() !== originalContent.trim();

  return (
    <ModalOverlay onClick={handleBackdropClick}>
      <ModalContent>
        <p className="browser-warning">
          If this looks wonky to you it's because this browser doesn't support the CSS
          property 'aspect-ratio'.
        </p>

        {/* 使用原有的卡片堆叠样式作为编辑表单容器 */}
        <div className="stack">
          <div className="card">
            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="close-btn"
              disabled={isLoading}
            >
              <X size={16} />
            </button>

            {/* 头部 */}
            <div className="card-header">
              <div className="header-icon">
                <Edit3 size={20} />
              </div>
              <h3>编辑烦恼</h3>
            </div>

            {/* 原始内容显示 */}
            <div className="original-content">
              <label>原始内容：</label>
              <div className="original-text">{originalContent}</div>
            </div>

            {/* 编辑区域 */}
            <div className="edit-area">
              <label>新内容：</label>
              <textarea
                ref={textareaRef}
                value={content}
                onChange={handleContentChange}
                onKeyDown={handleKeyDown}
                placeholder="请输入修改后的烦恼内容..."
                disabled={isLoading}
              />
              <div className="char-count">{content.length} 字</div>
            </div>

            {/* 操作按钮 */}
            <div className="actions">
              <button
                onClick={handleReset}
                disabled={isLoading || !hasChanges}
                className="action-btn secondary"
              >
                <RotateCcw size={14} />
                重置
              </button>
              <button
                onClick={onClose}
                disabled={isLoading}
                className="action-btn secondary"
              >
                取消
              </button>
              <button
                onClick={handleConfirm}
                disabled={isLoading || !hasChanges}
                className="action-btn primary"
              >
                {isLoading ? (
                  <>
                    <div className="spinner"></div>
                    保存中...
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    保存
                  </>
                )}
              </button>
            </div>

            {/* 变更提示 */}
            {hasChanges && (
              <div className="change-indicator">
                <div className="change-dot"></div>
                检测到内容变更
              </div>
            )}
          </div>
        </div>
      </ModalContent>
    </ModalOverlay>
  );
};

// Modal 背景层
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

// Modal 内容容器
const ModalContent = styled.div`
  max-width: 600px;
  width: 100%;
  background: transparent;
  border-radius: 1.5rem;
  position: relative;
  padding: 2rem;
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .browser-warning {
    display: none;
    margin-bottom: 2rem;
  }

  @supports not (aspect-ratio: 3 / 2) {
    .browser-warning {
      display: block;
    }
  }

  /* 卡片堆叠样式 - 保留原有的设计 */
  .stack {
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
    transition: 0.25s ease;
    position: relative;

    &:hover {
      transform: rotate(2deg);

      .card:before {
        transform: translateY(-2%) rotate(-4deg);
      }

      .card:after {
        transform: translateY(2%) rotate(4deg);
      }
    }
  }

  .card {
    aspect-ratio: 3 / 2;
    border: 4px solid #0096E1;
    background-color: #fff;
    position: relative;
    transition: 0.15s ease;
    cursor: default;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 10px 15px -3px rgba(0, 150, 225, 0.1);

    &:before,
    &:after {
      content: "";
      display: block;
      position: absolute;
      height: 100%;
      width: 100%;
      border: 4px solid #0096E1;
      background-color: #fff;
      transform-origin: center center;
      z-index: -1;
      transition: 0.15s ease;
      top: 0;
      left: 0;
      border-radius: 1rem;
    }

    &:before {
      transform: translateY(-2%) rotate(-6deg);
      background-color: #f0f9ff;
    }

    &:after {
      transform: translateY(2%) rotate(6deg);
      background-color: #e0f2fe;
    }
  }

  /* 关闭按钮 */
  .close-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: #f3f4f6;
    border: none;
    color: #6b7280;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
    z-index: 10;

    &:hover:not(:disabled) {
      background: #e5e7eb;
      color: #374151;
      transform: scale(1.05);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  /* 头部样式 */
  .card-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;

    .header-icon {
      width: 3rem;
      height: 3rem;
      background: #dbeafe;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #0096E1;
    }

    h3 {
      font-size: 1.5rem;
      font-weight: bold;
      color: #1f2937;
      margin: 0;
    }
  }

  /* 原始内容区域 */
  .original-content {
    margin-bottom: 1.5rem;

    label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }

    .original-text {
      background: #f9fafb;
      border: 2px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1rem;
      font-size: 0.875rem;
      line-height: 1.5;
      color: #4b5563;
      min-height: 3rem;
    }
  }

  /* 编辑区域 */
  .edit-area {
    margin-bottom: 1.5rem;
    position: relative;

    label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }

    textarea {
      width: 100%;
      min-height: 120px;
      padding: 1rem;
      border: 2px solid #e5e7eb;
      border-radius: 0.75rem;
      font-size: 0.875rem;
      line-height: 1.5;
      color: #1f2937;
      background: #fff;
      resize: vertical;
      transition: all 0.2s;
      font-family: inherit;

      &:focus {
        outline: none;
        border-color: #0096E1;
        box-shadow: 0 0 0 3px rgba(0, 150, 225, 0.1);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      &::placeholder {
        color: #9ca3af;
      }
    }

    .char-count {
      position: absolute;
      bottom: 0.75rem;
      right: 0.75rem;
      font-size: 0.75rem;
      color: #9ca3af;
      pointer-events: none;
    }
  }

  /* 操作按钮区域 */
  .actions {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 1rem;

    .action-btn {
      flex: 1;
      padding: 0.75rem 1rem;
      border-radius: 0.75rem;
      border: 2px solid;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      &.secondary {
        background: #fff;
        border-color: #e5e7eb;
        color: #6b7280;

        &:hover:not(:disabled) {
          background: #f9fafb;
          border-color: #d1d5db;
          color: #4b5563;
        }
      }

      &.primary {
        background: #0096E1;
        border-color: #0096E1;
        color: #fff;

        &:hover:not(:disabled) {
          background: #0284c7;
          border-color: #0284c7;
          transform: translateY(-1px);
          box-shadow: 0 4px 6px -1px rgba(0, 150, 225, 0.2);
        }
      }
    }

    .spinner {
      width: 1rem;
      height: 1rem;
      border: 2px solid #fff;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  }

  /* 变更提示 */
  .change-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: #dbeafe;
    border: 1px solid #93c5fd;
    border-radius: 0.75rem;
    font-size: 0.875rem;
    color: #1d4ed8;

    .change-dot {
      width: 0.5rem;
      height: 0.5rem;
      background: #3b82f6;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
  }
`;

export default UpdateWorryRecord;
