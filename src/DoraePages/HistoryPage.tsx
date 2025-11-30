import React, { useState, useEffect } from 'react';
import { Sparkles, Trash2, FileText, Loader } from 'lucide-react';
import { getWorryHistory, deleteWorry, generateWeeklyReport } from './api';
import { DoraeModal } from '../components/Dorae/check';
import type { HistoryRecord } from './types';

const HistoryPage: React.FC = () => {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [reportModal, setReportModal] = useState<string | null>(null);
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [deleteModal, setDeleteModal] = useState<string | null>(null);

    useEffect(() => {
        loadHistory();
    }, [page]);

    const loadHistory = async () => {
        setIsLoading(true);
        try {
            const response = await getWorryHistory(page, 20);
            if (response.code === 200) {
                setHistory(response.data.list);
                setTotal(response.data.total);
            }
        } catch (err) {
            console.error('Load history error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        setDeleteModal(id);
    };

    const confirmDelete = async () => {
        if (!deleteModal) return;

        try {
            const response = await deleteWorry(deleteModal);
            if (response.code === 200) {
                setHistory(prev => prev.filter(item => item.id !== deleteModal));
            }
        } catch (err) {
            console.error('Delete error:', err);
            // 删除失败可以通过弹窗提示
        } finally {
            setDeleteModal(null);
        }
    };

    const handleGenerateReport = async () => {
        setIsGeneratingReport(true);
        try {
            const response = await generateWeeklyReport();
            if (response.code === 200) {
                setReportModal(response.data.reportContent);
            }
        } catch (err) {
            console.error('Generate report error:', err);
            alert('生成报告失败，请重试');
        } finally {
            setIsGeneratingReport(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* 标题栏 */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#0096E1] rounded-full flex items-center justify-center">
                        <FileText className="text-white" size={24} />
                    </div>
                    时光机记录
                </h2>

                <button
                    onClick={handleGenerateReport}
                    disabled={isGeneratingReport || history.length === 0}
                    className="bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-indigo-600 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isGeneratingReport ? (
                        <>
                            <Loader size={18} className="animate-spin" />
                            <span>生成中...</span>
                        </>
                    ) : (
                        <>
                            <Sparkles size={18} />
                            <span>生成成长周报</span>
                        </>
                    )}
                </button>
            </div>

            {/* 周报模态框 */}
            {reportModal && (
                <div className="mb-8 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border-2 border-indigo-200 shadow-lg relative animate-fade-in">
                    <button
                        onClick={() => setReportModal(null)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <Trash2 size={20} />
                    </button>
                    <h3 className="text-indigo-600 font-bold text-xl mb-4 flex items-center gap-2">
                        <FileText size={20} />
                        {JSON.parse(localStorage.getItem('doraemon_user') || '{}').nickname || '大雄'}的成长报告
                    </h3>
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{reportModal}</p>
                </div>
            )}

            {/* 历史记录列表 */}
            <div className="space-y-4">
                {isLoading ? (
                    <div className="text-center py-20">
                        <Loader size={40} className="animate-spin text-[#0096E1] mx-auto mb-4" />
                        <p className="text-gray-400">加载中...</p>
                    </div>
                ) : history.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                        <div className="text-6xl mb-4">📝</div>
                        <p className="text-gray-400 text-lg">还没有记录哦，快去和哆啦A梦聊聊吧！</p>
                    </div>
                ) : (
                    <>
                        {history.map((record) => (
                            <div
                                key={record.id}
                                className="p-6 rounded-2xl cursor-pointer select-none transition-all duration-500 hover:scale-105 active:scale-95 active:rotate-[1.7deg]"
                                style={{
                                    background: 'rgba(224, 242, 254, 0.58)',
                                    border: '1px solid white',
                                    boxShadow: '12px 17px 51px rgba(0, 150, 225, 0.22)',
                                    backdropFilter: 'blur(6px)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.border = '1px solid #0096E1';
                                    e.currentTarget.style.boxShadow = '12px 17px 51px rgba(0, 150, 225, 0.35)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.border = '1px solid white';
                                    e.currentTarget.style.boxShadow = '12px 17px 51px rgba(0, 150, 225, 0.22)';
                                }}
                            >
                                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                                    <span className="text-sm font-bold text-[#0096E1] bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-blue-200">
                                        📅 {record.date}
                                    </span>
                                    <button
                                        onClick={() => handleDelete(record.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-white/50"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <p className="text-gray-700 mb-4 italic text-lg leading-relaxed font-medium">
                                    "{record.worry}"
                                </p>

                                <div className="flex items-center gap-4 bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-blue-100">
                                    <div className="text-5xl flex-shrink-0">{record.gadget.emoji}</div>
                                    <div className="flex-1">
                                        <div className="font-bold text-[#0096E1] text-lg mb-1">
                                            {record.gadget.name}
                                        </div>
                                        <div className="text-sm text-blue-500 flex items-center gap-2 mb-2">
                                            <Sparkles size={12} />
                                            <span>AI 推荐 · {record.gadget.type}</span>
                                        </div>
                                        <p className="text-sm text-gray-600">{record.gadget.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* 分页 */}
                        {total > 20 && (
                            <div className="flex justify-center gap-2 mt-8">
                                <button
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className="px-4 py-2 bg-white rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                >
                                    上一页
                                </button>
                                <span className="px-4 py-2 bg-[#0096E1] text-white rounded-lg font-bold">
                                    {page}
                                </span>
                                <button
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={page * 20 >= total}
                                    className="px-4 py-2 bg-white rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                >
                                    下一页
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* 删除确认弹窗 */}
            <DoraeModal
                isOpen={deleteModal !== null}
                onClose={() => setDeleteModal(null)}
                title="确认删除"
                message="确定要删除这条烦恼记录吗？删除后将无法恢复哦！"
                type="confirm"
                onConfirm={confirmDelete}
                confirmText="确定删除"
                cancelText="取消"
            />
        </div>
    );
};

export default HistoryPage;
