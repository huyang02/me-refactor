import React from 'react';
import { X, Check, AlertTriangle, Loader, Sparkles } from 'lucide-react';
const checkbackImage = new URL('@/assets/Doraepicture/checkback.png', import.meta.url).href;

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  type?: 'confirm' | 'alert' | 'success' | 'loading' | 'info';
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  showLoading?: boolean;
}

const DoraeModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = '',
  message = '',
  type = 'confirm',
  onConfirm,
  confirmText = '确定',
  cancelText = '取消',
  showLoading = false
}) => {
  if (!isOpen) return null;

  // 调试：检查图片路径
  console.log('背景图片路径:', checkbackImage);

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          icon: <Check className="w-6 h-6 text-green-500" />,
          iconBg: 'bg-green-100',
          borderColor: 'border-green-200',
          confirmBg: 'bg-green-500 hover:bg-green-600'
        };
      case 'alert':
        return {
          icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
          iconBg: 'bg-yellow-100',
          borderColor: 'border-yellow-200',
          confirmBg: 'bg-yellow-500 hover:bg-yellow-600'
        };
      case 'loading':
        return {
          icon: <Loader />,
          iconBg: 'bg-blue-100',
          borderColor: 'border-blue-200',
          confirmBg: 'bg-blue-500 hover:bg-blue-600'
        };
      case 'info':
        return {
          icon: <Sparkles className="w-6 h-6 text-blue-500" />,
          iconBg: 'bg-blue-100',
          borderColor: 'border-blue-200',
          confirmBg: 'bg-blue-500 hover:bg-blue-600'
        };
      default:
        return {
          icon: <Sparkles className="w-6 h-6 text-blue-500" />,
          iconBg: 'bg-blue-100',
          borderColor: 'border-blue-200',
          confirmBg: 'bg-blue-500 hover:bg-blue-600'
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={handleBackdropClick}
    >
      <div
        className="rounded-3xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-100 hover:scale-[1.02] border-2 border-gray-100 overflow-hidden relative"
        style={{
          backgroundImage: `url(${checkbackImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: 'transparent'
        }}
      >
        {/* 内容背景层 */}
        <div className="bg-white/55 min-h-full">
          {/* Header with icon and close button */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full ${styles.iconBg} flex items-center justify-center`}>
                {type === 'loading' ? (
                  <div className="w-6 h-6">
                    <Loader />
                  </div>
                ) : (
                  styles.icon
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-800">
                {title || (type === 'confirm' ? '确认操作' : type === 'alert' ? '提示' : type === 'success' ? '成功' : type === 'loading' ? '处理中' : '信息')}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-gray-600 leading-relaxed text-center">
              {message}
            </p>
          </div>

          {/* Actions */}
          {type !== 'loading' && (
            <div className="flex gap-3 p-6 pt-0">
            {type === 'confirm' && (
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3 rounded-2xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                disabled={showLoading}
              >
                {cancelText}
              </button>
            )}
            <button
              onClick={handleConfirm}
              disabled={showLoading}
              className={`flex-1 px-6 py-3 rounded-2xl text-white font-medium transition-all transform hover:scale-105 active:scale-95 ${styles.confirmBg} ${
                showLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {showLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader />
                  <span>处理中...</span>
                </div>
              ) : (
                confirmText
              )}
            </button>
          </div>
        )}

        {/* 哆啦A梦装饰元素 */}
        <div className="absolute -bottom-2 -right-2 w-20 h-20 opacity-20">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-yellow-300 blur-xl"></div>
        </div>
        </div>
      </div>
    </div>
  );
};

// 重写原有的 CheckButton 组件
const CheckButton = () => {
  return (
    <button className="group relative px-6 py-3 bg-blue-500 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg">
      <span className="flex items-center gap-2">
        <Check className="w-5 h-5" />
        确认
      </span>
      <div className="absolute inset-0 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </button>
  );
};

export { DoraeModal, CheckButton };
