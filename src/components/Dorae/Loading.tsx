
const Loader = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="relative w-6 h-6">
        {/* 外圈 - 蓝色 */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-400 border-l-blue-400 animate-spin"></div>
        {/* 中圈 - 白色 */}
        <div className="absolute inset-1 rounded-full border border-transparent border-t-white border-r-white animate-spin" style={{ animationDuration: '0.8s' }}></div>
        {/* 内圈 - 黄色 */}
        <div className="absolute inset-2 rounded-full border border-transparent border-b-yellow-400 border-l-yellow-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.6s' }}></div>
        {/* 中心点 - 红色小圆 */}
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      </div>
      {/* 哆啦A梦铃铛装饰 */}
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
      </div>
    </div>
  );
};

export { Loader };