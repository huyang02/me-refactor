import React, { useState, useRef } from 'react';
import { Sparkles, RefreshCw, Volume2, StopCircle, Loader, Home as HomeIcon } from 'lucide-react';
import { regenerateGadget, generateTTS } from './api';
import { DoraeModal } from '../components/Dorae/check';
import type { Gadget, User } from './types';
import DoraemonResultImg from '../assets/Doraepicture/Result.png';
import GlowCard from '../components/Dorae/Result_left';

interface ResultPageProps {
    gadget: Gadget;
    worry: string;
    recordId?: string;
    onBackHome: () => void;
    onGadgetUpdated?: (newGadget: Gadget) => void;
    onUpdateUser: (updatedUser: Partial<User>) => void;
}

const DoraemonHead = () => {
    return (
        <img
            src={DoraemonResultImg}
            alt="Doraemon"
            className="w-20 h-20 rounded-full object-cover shadow-lg flex-shrink-0"
        />
    );
};

const ResultPage: React.FC<ResultPageProps> = ({
    gadget,
    worry,
    recordId,
    onBackHome,
    onGadgetUpdated,
    onUpdateUser,
}) => {
    const [currentGadget, setCurrentGadget] = useState(gadget);
    const [isRegenerating, setIsRegenerating] = useState(false);
    const [isPlayingAudio, setIsPlayingAudio] = useState(false);
    const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [alertModal, setAlertModal] = useState<{ message: string; type: 'alert' | 'success' } | null>(null);

    const handleRegenerate = async () => {
        if (!recordId) return;
        setIsRegenerating(true);
        try {
            const response = await regenerateGadget(recordId);
            if (response.code === 200) {
                setCurrentGadget(response.data.gadget);
                onGadgetUpdated?.(response.data.gadget);

                // 更换道具成功，如果后端返回了最新的铜锣烧数量，则更新
                if (response.data.userDorayakiCount !== undefined) {
                    onUpdateUser({ dorayakiCount: response.data.userDorayakiCount });
                    console.log('更换道具后铜锣烧数量:', response.data.userDorayakiCount);
                }
            }
        } catch (err) {
            console.error('Regenerate error:', err);
            setAlertModal({ message: '更换道具失败，请重试', type: 'alert' });
        } finally {
            setIsRegenerating(false);
        }
    };

    const handlePlayVoice = async () => {
        if (isPlayingAudio) {
            audioRef.current?.pause();
            if (audioRef.current) {
                audioRef.current.currentTime = 0;
            }
            setIsPlayingAudio(false);
            return;
        }

        if (!currentGadget.dialogue) return;

        setIsGeneratingVoice(true);
        try {
            const audioBlob = await generateTTS(currentGadget.dialogue);
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio(audioUrl);
            audioRef.current = audio;
            audio.onended = () => setIsPlayingAudio(false);
            await audio.play();
            setIsPlayingAudio(true);
        } catch (err) {
            console.error('TTS error:', err);
            setAlertModal({ message: '语音生成失败，请重试', type: 'alert' });
        } finally {
            setIsGeneratingVoice(false);
        }
    };

    return (
        <>
            <div className="max-w-6xl mx-auto">
            {/* 顶部装饰背景 */}
            <div className="relative mb-8">
                <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#0096E1] to-transparent rounded-b-[50%] -z-10 opacity-20"></div>
                <div className="text-center pt-8 pb-4">
                    <h3 className="text-yellow-500 font-black text-5xl drop-shadow-lg animate-bounce inline-block">
                        锵锵锵！
                    </h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* 左侧：道具卡片 */}
                <div className="transform hover:rotate-1 transition-all lg:sticky lg:top-24">
                    <GlowCard>
                        <div className="absolute top-4 right-4 text-xs bg-gray-100 px-3 py-1.5 rounded-full font-bold flex items-center gap-2 z-10">
                            <Sparkles size={12} className="text-[#0096E1]" />
                            <span>AI 生成</span>
                        </div>

                        <div className="text-center mb-6">
                            <div className={`w-48 h-48 mx-auto ${currentGadget.color || 'bg-blue-100'} rounded-full flex items-center justify-center text-9xl shadow-2xl mb-8 transform group-hover:scale-110 transition-transform duration-500`}>
                                {currentGadget.emoji}
                            </div>
                            <h2 className="text-4xl font-black text-gray-800 mb-3">{currentGadget.name}</h2>
                            <span className="inline-block px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-full font-bold">
                                #{currentGadget.type}
                            </span>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                            <p className="text-gray-700 leading-relaxed text-lg text-center">
                                {currentGadget.description}
                            </p>
                        </div>
                    </GlowCard>
                </div>

                {/* 右侧：对话与操作 */}
                <div className="space-y-6">
                    {/* 哆啦A梦对话 */}
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <DoraemonHead />
                        </div>
                        <div className="flex-1 relative">
                            {/* 对话气泡尖角 - 放在外面 */}
                            <div className="absolute left-0 top-6 w-4 h-4 bg-white border-l-2 border-b-2 border-[#0096E1] rotate-45 -translate-x-2 z-20"></div>

                            <GlowCard className="rounded-2xl rounded-tl-none">
                                <p className="text-[#0096E1] font-medium text-lg leading-relaxed mb-4">
                                    {currentGadget.dialogue}
                                </p>

                                {/* 语音按钮 */}
                                <button
                                    onClick={handlePlayVoice}
                                    disabled={isGeneratingVoice}
                                    className={`flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-lg transition-all ${isPlayingAudio
                                        ? 'bg-red-100 text-red-500 hover:bg-red-200'
                                        : 'bg-blue-100 text-blue-500 hover:bg-blue-200'
                                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {isGeneratingVoice ? (
                                        <>
                                            <Loader size={16} className="animate-spin" />
                                            <span>生成中...</span>
                                        </>
                                    ) : isPlayingAudio ? (
                                        <>
                                            <StopCircle size={16} />
                                            <span>停止播放</span>
                                        </>
                                    ) : (
                                        <>
                                            <Volume2 size={16} />
                                            <span>听哆啦A梦说</span>
                                        </>
                                    )}
                                </button>
                            </GlowCard>
                        </div>
                    </div>

                    {/* 烦恼回顾 */}
                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                        <h4 className="text-sm font-bold text-gray-400 uppercase mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                            你的烦恼
                        </h4>
                        <p className="text-gray-700 italic leading-relaxed pl-4 border-l-2 border-blue-200">
                            "{worry}"
                        </p>
                    </div>

                    {/* 操作按钮 */}
                    <div className="grid grid-cols-1 gap-4 pt-4">
                        {recordId && (
                            <button
                                onClick={handleRegenerate}
                                disabled={isRegenerating}
                                className="w-full bg-[#D91E18] text-white font-bold py-4 rounded-xl shadow-[0_4px_0_rgb(150,0,0)] hover:translate-y-[-2px] hover:shadow-[0_6px_0_rgb(150,0,0)] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isRegenerating ? (
                                    <>
                                        <Loader size={20} className="animate-spin" />
                                        <span>正在翻找百宝袋...</span>
                                    </>
                                ) : (
                                    <>
                                        <RefreshCw size={20} />
                                        <span>这个道具不行，换一个！</span>
                                    </>
                                )}
                            </button>
                        )}

                        <button
                            onClick={onBackHome}
                            className="w-full bg-white text-gray-700 border-2 border-gray-200 font-bold py-4 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 text-lg"
                        >
                            <HomeIcon size={20} />
                            <span>谢谢哆啦A梦，我好多了</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Alert 弹窗 */}
        {alertModal && (
            <DoraeModal
                isOpen={true}
                onClose={() => setAlertModal(null)}
                title={alertModal.type === 'alert' ? '提示' : '成功'}
                message={alertModal.message}
                type={alertModal.type}
                confirmText="确定"
            />
        )}
        </>
    );
};

export default ResultPage;
