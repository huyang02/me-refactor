import React from 'react';
import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  onClear,
  placeholder = "搜索道具..."
}) => {
  return (
    <div className="relative group">
      {/* 3D搜索框容器 */}
      <div className="relative flex items-center gap-2 p-2 bg-[#f0f0f0] border-4 border-black max-w-xs transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] transform-gpu hover:scale-105"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(10deg) rotateY(-10deg)',
          boxShadow: '10px 10px 0 #000',
          perspective: '1000px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'rotateX(5deg) rotateY(1deg) scale(1.05)';
          e.currentTarget.style.boxShadow = '25px 25px 0 -5px #e9b50b, 25px 25px 0 0 #000';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'rotateX(10deg) rotateY(-10deg)';
          e.currentTarget.style.boxShadow = '10px 10px 0 #000';
        }}
      >
        {/* 阴影层 */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            transform: 'translateZ(-50px)',
            background: 'linear-gradient(45deg, rgba(255, 107, 107, 0.4) 0%, rgba(255, 107, 107, 0.1) 100%)',
            filter: 'blur(20px)'
          }}
        />

        {/* 搜索按钮 */}
        <button
          className="flex items-center justify-center p-1 border-3 border-black bg-[#e9b50b] transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 font-bold uppercase hover:bg-[#e9b50b]"
          style={{
            transform: 'translateZ(20px)',
            borderStyle: 'solid'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateZ(10px) translateX(-5px) translateY(-5px)';
            e.currentTarget.style.boxShadow = '5px 5px 0 0 #000';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateZ(20px)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Search size={14} className="text-black" />
        </button>

        {/* 搜索输入框 */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full outline-none border-3 border-black p-1.5 text-xs bg-white text-black transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] z-10 placeholder:text-gray-600 placeholder:font-bold placeholder:uppercase"
            style={{
              transform: 'translateZ(10px)',
              borderStyle: 'solid'
            }}
            onFocus={(e) => {
              e.currentTarget.style.transform = 'translateZ(20px) translateX(-5px) translateY(-5px)';
              e.currentTarget.style.boxShadow = '5px 5px 0 0 #000';
              e.currentTarget.style.backgroundColor = '#f0f0f0';
            }}
            onBlur={(e) => {
              e.currentTarget.style.transform = 'translateZ(10px)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.backgroundColor = '#fff';
            }}
          />

          {/* 清除按钮 */}
          {value && (
            <button
              onClick={onClear}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
              style={{
                transform: 'translateY(-50%) translateZ(15px)'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
              </svg>
            </button>
          )}
        </div>

        {/* 标签 */}
        <div
          className="absolute -top-2 left-2 bg-[#e9b50b] text-black font-bold px-1 py-0.5 text-xs border-2 border-black"
          style={{
            transform: 'translateZ(50px)',
            zIndex: 20
          }}
        >
          SEARCH
        </div>
      </div>
    </div>
  );
};

export default SearchInput;
