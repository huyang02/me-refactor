import React, { useState, useRef } from 'react';
import { Sparkles, RefreshCw, Volume2, StopCircle, Loader, Home as HomeIcon } from 'lucide-react';
import { regenerateGadget, generateTTS } from './api';
import type { Gadget } from './types';

interface ResultPageProps {
    gadget: Gadget;
    worry: string;
    recordId?: string;
    onBackHome: () => void;
    onGadgetUpdated?: (newGadget: Gadget) => void;
}

const DoraemonHead = () => {
    return (
        <div className="w-20 h-20 rounded-full bg-[#0096E1] border-2 border-black relative flex items-center justify-center overflow-hidden shadow-lg flex-shrink-0">
            <div className="w-[85%] h-[80%] bg-white rounded-full absolute bottom-[-5%] border-2 border-black"></div>
            <div className="absolute top-[15%] flex space-x-[-2px]">
                <div className="w-5 h-5 bg-white rounded-full border-2 border-black flex items-center justify-center relative">
                    <div className="w-[20%] h-[40%] bg-black rounded-full translate-x-[30%]"></div>
                </div>
                <div className="w-5 h-5 bg-white rounded-full border-2 border-black flex items-center justify-center relative">
                    <div className="w-[20%] h-[40%] bg-black rounded-full translate-x-[-30%]"></div>
                </div>
            </div>
            <div className="w-2.5 h-2.5 bg-[#D91E18] rounded-full border-2 border-black absolute top-[35%] z-10">
                <div className="w-[30%] h-[30%] bg-white rounded-full absolute top-[10%] left-[20%]"></div>
            </div>
        </div>
    );
};

const ResultPage: React.FC<ResultPageProps> = ({
    gadget,
    worry,
    recordId,
    onBackHome,
    onGadgetUpdated,
}) => {
    const [currentGadget, setCurrentGadget] = useState(gadget);
    const [isRegenerating, setIsRegenerating] = useState(false);
    const [isPlayingAudio, setIsPlayingAudio] = useState(false);
    const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const handleRegenerate = async () => {
        if (!recordId) return;
        setIsRegenerating(true);
        try {
            const response = await regenerateGadget(recordId);
            if (response.code === 200) {
                setCurrentGadget(response.data.gadget);
                onGadgetUpdated?.(response.data.gadget);
            }
        } catch (err) {
            console.error('Regenerate error:', err);
            alert('更换道具失败，请重试');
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
            alert('语音生成失败，请重试');
        } finally {
            setIsGeneratingVoice(false);
        }
    };

    return (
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
                <div className="bg-white rounded-3xl shadow-2xl border-4 border-black p-8 transform hover:rotate-1 transition-all relative group lg:sticky lg:top-24">
                    <div className="absolute top-4 right-4 text-xs bg-gray-100 px-3 py-1.5 rounded-full font-bold flex items-center gap-2">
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
                </div>

                {/* 右侧：对话与操作 */}
                <div className="space-y-6">
                    {/* 哆啦A梦对话 */}
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <DoraemonHead />
                        </div>
                        <div className="flex-1 bg-white p-6 rounded-2xl rounded-tl-none border-2 border-black shadow-lg relative">
                            <div className="absolute -left-2 top-6 w-4 h-4 bg-white border-l-2 border-b-2 border-black rotate-45"></div>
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
    );
};

export default ResultPage;
