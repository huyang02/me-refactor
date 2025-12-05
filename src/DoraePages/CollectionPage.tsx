import React, { useState, useEffect } from 'react';
import { Grid, Sparkles, X, Loader, RefreshCw } from 'lucide-react';
import { getGadgetCollection } from './api';
import type { Gadget } from './types';

const CollectionPage: React.FC = () => {
    const [gadgets, setGadgets] = useState<Gadget[]>([]);
    const [selectedGadget, setSelectedGadget] = useState<Gadget | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [unlockedCount, setUnlockedCount] = useState(0);
    const [totalGadgets, setTotalGadgets] = useState(100);

    useEffect(() => {
        loadCollection();
    }, []);

    const loadCollection = async () => {
        setIsLoading(true);
        try {
            const response = await getGadgetCollection();
            if (response.code === 200) {
                setGadgets(response.data.gadgets);
                setUnlockedCount(response.data.unlockedCount);
                setTotalGadgets(response.data.totalGadgets);
            }
        } catch (err) {
            console.error('Load collection error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const progress = totalGadgets > 0 ? (unlockedCount / totalGadgets) * 100 : 0;

    return (
        <div className="max-w-7xl mx-auto">
            {/* 标题和进度 */}
            <div className="mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                            <div className="w-12 h-12 bg-[#0096E1] rounded-full flex items-center justify-center">
                                <Grid className="text-white" size={24} />
                            </div>
                            道具图鉴
                        </h2>
                        <button
                            onClick={() => loadCollection()}
                            disabled={isLoading}
                            className="flex items-center gap-2 px-3 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors disabled:opacity-50"
                            title="刷新收藏数据"
                        >
                            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                            <span className="text-sm font-medium">刷新</span>
                        </button>
                    </div>
                    <span className="text-lg font-bold bg-[#D91E18] text-white px-4 py-2 rounded-full shadow-md">
                        {unlockedCount} / {totalGadgets}
                    </span>
                </div>

                {/* 进度条 */}
                <div className="bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                    <div
                        className="bg-gradient-to-r from-[#0096E1] to-[#00D4FF] h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                        style={{ width: `${progress}%` }}
                    >
                        {progress > 10 && (
                            <span className="text-xs font-bold text-white drop-shadow-md">
                                {progress.toFixed(1)}%
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* 道具网格 */}
            {isLoading ? (
                <div className="text-center py-20">
                    <Loader size={40} className="animate-spin text-[#0096E1] mx-auto mb-4" />
                    <p className="text-gray-400">加载中...</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {gadgets.map((gadget, i) => (
                        <div
                            key={i}
                            onClick={() => setSelectedGadget(gadget)}
                            className="aspect-square bg-white rounded-2xl shadow-md border-2 border-gray-100 flex flex-col items-center justify-center p-4 hover:border-[#0096E1] hover:scale-105 hover:shadow-xl transition-all cursor-pointer active:scale-95 group"
                        >
                            <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">
                                {gadget.emoji}
                            </div>
                            <div className="text-sm text-center font-bold text-gray-700 leading-tight line-clamp-2 px-2">
                                {gadget.name}
                            </div>
                            {gadget.firstObtainedAt && (
                                <div className="text-xs text-gray-400 mt-2">
                                    {new Date(gadget.firstObtainedAt).toLocaleDateString()}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* 未解锁占位符 */}
                    {Array.from({ length: Math.max(0, totalGadgets - gadgets.length) }).map((_, i) => (
                        <div
                            key={`lock-${i}`}
                            className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center opacity-50 border-2 border-gray-100"
                        >
                            <div className="text-center">
                                <div className="text-5xl text-gray-300 mb-2">🔒</div>
                                <div className="text-xs text-gray-400">未解锁</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* 道具详情模态框 */}
            {selectedGadget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative animate-slide-up">
                        {/* 模态框头部 */}
                        <div
                            className={`p-6 ${selectedGadget.color || 'bg-blue-100'} flex justify-between items-start relative overflow-hidden`}
                        >
                            <div className="absolute top-[-20%] right-[-10%] text-9xl opacity-10 select-none pointer-events-none">
                                {selectedGadget.emoji}
                            </div>
                            <div className="flex items-center gap-4 z-10">
                                <div className="text-7xl bg-white p-4 rounded-2xl shadow-lg">
                                    {selectedGadget.emoji}
                                </div>
                                <div>
                                    <h3 className="font-black text-2xl text-gray-800 mb-2">
                                        {selectedGadget.name}
                                    </h3>
                                    <span className="text-sm bg-white/60 px-3 py-1 rounded-full font-bold text-gray-600">
                                        #{selectedGadget.type}
                                    </span>
                                    {selectedGadget.firstObtainedAt && (
                                        <div className="text-sm text-gray-600 mt-2">
                                            首次获得: {new Date(selectedGadget.firstObtainedAt).toLocaleDateString()}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedGadget(null)}
                                className="z-10 bg-white/40 hover:bg-white p-2 rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* 模态框内容 */}
                        <div className="p-6 overflow-y-auto flex-1">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
                                <Sparkles size={14} />
                                道具说明书
                            </h4>
                            <p className="text-base text-gray-700 bg-gray-50 p-5 rounded-xl border border-gray-200 leading-relaxed">
                                {selectedGadget.description}
                            </p>

                            {selectedGadget.dialogue && (
                                <div className="mt-6">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">
                                        哆啦A梦的话
                                    </h4>
                                    <div className="bg-blue-50 p-5 rounded-xl border-2 border-blue-200">
                                        <p className="text-[#0096E1] font-medium leading-relaxed italic">
                                            "{selectedGadget.dialogue}"
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CollectionPage;
