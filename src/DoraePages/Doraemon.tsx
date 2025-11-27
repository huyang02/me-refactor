import React, { useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import { Sparkles, History, Grid, Home, RefreshCw, Trash2, LogIn, Volume2, StopCircle, FileText, Loader, LogOut, X, Plus, ChevronRight } from 'lucide-react';

/**
 * 哆啦A梦的解忧百宝袋 - TypeScript 版本
 * 新增功能：
 * 1. 退出登录 (Logout)
 * 2. 道具详情模态框 (Gadget Detail Modal)
 * 3. 道具维度的历史记录查看与删除
 * 4. 指定道具解决新烦恼 (Force Gadget Usage)
 */

// --- TypeScript 接口定义 ---
interface Gadget {
  name: string;
  emoji: string;
  description: string;
  dialogue: string;
  type: string;
  color: string;
}

interface HistoryRecord {
  id: number;
  date: string;
  worry: string;
  gadget: Gadget;
}

interface User {
  name: string;
  role: string;
}

type ScreenType = 'login' | 'home' | 'loading' | 'result' | 'history' | 'collection';

// --- 全局配置 ---
const apiKey = ""; // 运行时环境会自动注入 API Key

// --- 哆啦A梦系统提示词 ---
const DORAEMON_SYSTEM_PROMPT = `
你现在是22世纪的育儿机器人"哆啦A梦"。
你的任务是倾听用户的烦恼，并从你的四次元百宝袋中拿出一个最合适的道具来解决问题。

请严格遵守以下 JSON 格式返回数据，不要包含 Markdown 格式标记：
{
  "name": "道具名称",
  "emoji": "道具Emoji",
  "description": "道具的简短官方说明",
  "dialogue": "用哆啦A梦的语气安慰用户，并介绍道具用法。称呼用户为'大雄君'。语气要亲切、有时有点爱操心。",
  "type": "道具类型(例如: 学习, 交通, 生活, 整蛊, 防身)",
  "color": "bg-blue-100" (从 bg-blue-100, bg-yellow-100, bg-pink-100, bg-green-100, bg-purple-100 中选一个)
}
`;

// --- API 工具函数 ---

async function callGemini(
  prompt: string,
  historyContext: string = "",
  specificGadgetName: string | null = null
): Promise<Gadget> {
  const delays = [1000, 2000, 4000, 8000, 16000];
  let lastError: Error | null = null;

  for (let i = 0; i <= delays.length; i++) {
    try {
      let finalPrompt = historyContext + prompt;

      // 如果指定了道具，强制 AI 使用该道具
      if (specificGadgetName) {
        finalPrompt += `\n\n[重要指令]：用户指定必须使用道具"${specificGadgetName}"来解决这个问题。请生成关于该道具的对话和描述。JSON中的 name 字段必须是 "${specificGadgetName}"。`;
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: finalPrompt }] }],
            systemInstruction: { parts: [{ text: DORAEMON_SYSTEM_PROMPT }] },
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      return JSON.parse(text);
    } catch (error) {
      lastError = error as Error;
      if (i < delays.length) {
        await new Promise(resolve => setTimeout(resolve, delays[i]));
      }
    }
  }

  console.error("Gemini API All Retries Failed:", lastError);
  return {
    name: specificGadgetName || "API 故障修复机",
    emoji: "🔧",
    description: "当网络不通畅时使用的道具。",
    dialogue: "哎呀，我的线路好像有点故障... 不过别担心，大雄君，休息一下再试吧！",
    type: "维护",
    color: "bg-gray-100"
  };
}

async function generateDoraemonVoice(text: string): Promise<string | null> {
  const delays = [1000, 2000, 4000, 8000, 16000];
  let lastError: Error | null = null;

  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Puck" }
                }
              }
            }
          })
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`TTS API Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    } catch (error) {
      lastError = error as Error;
      console.warn(`TTS Attempt ${i + 1} failed:`, error);
      if (i < delays.length) {
        await new Promise(resolve => setTimeout(resolve, delays[i]));
      }
    }
  }

  console.error("All TTS attempts failed:", lastError);
  return null;
}

function pcmToWav(pcmBase64: string): string {
  const binaryString = window.atob(pcmBase64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const wavHeader = new Uint8Array(44);
  const view = new DataView(wavHeader.buffer);
  const sampleRate = 24000;
  const numChannels = 1;
  view.setUint32(0, 0x52494646, false); view.setUint32(4, 36 + len, true);
  view.setUint32(8, 0x57415645, false); view.setUint32(12, 0x666d7420, false);
  view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true); view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true); view.setUint32(36, 0x64617461, false);
  view.setUint32(40, len, true);
  return URL.createObjectURL(new Blob([wavHeader, bytes], { type: 'audio/wav' }));
}

// --- 组件部分 ---

interface DoraemonHeadProps {
  size?: "md" | "lg";
}

const DoraemonHead: React.FC<DoraemonHeadProps> = ({ size = "md" }) => {
  const sizeClasses = size === "lg" ? "w-32 h-32" : "w-16 h-16";
  const eyeSize = size === "lg" ? "w-8 h-8" : "w-4 h-4";
  const noseSize = size === "lg" ? "w-4 h-4" : "w-2 h-2";
  return (
    <div className={`${sizeClasses} rounded-full bg-[#0096E1] border-2 border-black relative mx-auto flex items-center justify-center overflow-hidden shadow-lg`}>
      <div className="w-[85%] h-[80%] bg-white rounded-full absolute bottom-[-5%] border-2 border-black"></div>
      <div className="absolute top-[15%] flex space-x-[-2px]">
        <div className={`${eyeSize} bg-white rounded-full border-2 border-black flex items-center justify-center relative`}>
          <div className="w-[20%] h-[40%] bg-black rounded-full translate-x-[30%]"></div>
        </div>
        <div className={`${eyeSize} bg-white rounded-full border-2 border-black flex items-center justify-center relative`}>
          <div className="w-[20%] h-[40%] bg-black rounded-full translate-x-[-30%]"></div>
        </div>
      </div>
      <div className={`${noseSize} bg-[#D91E18] rounded-full border-2 border-black absolute top-[35%] z-10`}>
        <div className="w-[30%] h-[30%] bg-white rounded-full absolute top-[10%] left-[20%]"></div>
      </div>
      <div className="absolute top-[45%] w-full flex justify-center z-0">
        <div className="w-[60%] h-[1px] relative"><div className="absolute left-[-10%] top-2 w-[35%] h-[1px] bg-black rotate-12"></div><div className="absolute left-[-15%] top-4 w-[35%] h-[1px] bg-black"></div><div className="absolute left-[-10%] top-6 w-[35%] h-[1px] bg-black -rotate-12"></div><div className="absolute right-[-10%] top-2 w-[35%] h-[1px] bg-black -rotate-12"></div><div className="absolute right-[-15%] top-4 w-[35%] h-[1px] bg-black"></div><div className="absolute right-[-10%] top-6 w-[35%] h-[1px] bg-black rotate-12"></div></div>
      </div>
    </div>
  );
};

const Bell: React.FC = () => (
  <div className="w-8 h-8 rounded-full bg-[#F4D03F] border-2 border-black relative flex items-center justify-center shadow-md mx-auto my-2">
    <div className="w-full h-[2px] bg-black absolute top-[30%]"></div>
    <div className="w-2 h-2 rounded-full bg-black mt-1"></div>
    <div className="w-[2px] h-3 bg-black absolute bottom-0"></div>
  </div>
);

// --- 主应用 ---
const DoraemonApp: React.FC = () => {
  const [screen, setScreen] = useState<ScreenType>('login');
  const [user, setUser] = useState<User | null>(null);
  const [worryInput, setWorryInput] = useState<string>("");
  const [currentGadget, setCurrentGadget] = useState<Gadget | null>(null);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [dorayakiCount, setDorayakiCount] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [reportModal, setReportModal] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // New States for Gadget Detail Modal
  const [selectedGadget, setSelectedGadget] = useState<Gadget | null>(null);
  const [specificWorryInput, setSpecificWorryInput] = useState<string>("");
  const [isAddingSpecific, setIsAddingSpecific] = useState<boolean>(false);

  // 1. 登录 & 退出
  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUser({ name: "大雄", role: "user" });
    setDorayakiCount(1);
    setScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setScreen('login');
    setHistory([]);
    setDorayakiCount(0);
    setWorryInput("");
  };

  // 2. 提交烦恼
  const handleSubmitWorry = async () => {
    if (!worryInput.trim()) return;
    setScreen('loading');

    const gadgetData = await callGemini(`用户当前的烦恼是：${worryInput}`);

    setCurrentGadget(gadgetData);
    setScreen('result');

    const newRecord: HistoryRecord = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      worry: worryInput,
      gadget: gadgetData
    };
    setHistory(prev => [newRecord, ...prev]);
  };

  // 3. 更换道具
  const handleRegenerate = async () => {
    if (!currentGadget) return;
    setScreen('loading');
    const context = `之前的推荐是${currentGadget.name}，但用户想要换一个。用户烦恼是：${worryInput}。请推荐一个完全不同的道具。`;
    const newGadgetData = await callGemini("", context);
    setCurrentGadget(newGadgetData);
    setScreen('result');

    setHistory(prev => {
      const newHistory = [...prev];
      if (newHistory.length > 0) newHistory[0].gadget = newGadgetData;
      return newHistory;
    });
  };

  // 4. 删除记录
  const handleDelete = (id: number) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  // 5. 语音播放
  const handlePlayVoice = async () => {
    if (isPlayingAudio) {
      if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
      setIsPlayingAudio(false);
      return;
    }
    if (!currentGadget?.dialogue) return;

    setIsGenerating(true);
    const audioData = await generateDoraemonVoice(currentGadget.dialogue);
    setIsGenerating(false);

    if (audioData) {
      const audioUrl = pcmToWav(audioData);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => setIsPlayingAudio(false);
      audio.play();
      setIsPlayingAudio(true);
    }
  };

  // 6. 生成周报
  const handleGenerateReport = async () => {
    setIsGenerating(true);
    const historyText = history.map(h => `日期:${h.date}, 烦恼:${h.worry}, 道具:${h.gadget.name}`).join("\n");
    const prompt = `请根据以下用户（大雄）的近期烦恼记录，生成一份简短温馨的"大雄成长周报"。\n记录如下：\n${historyText}`;
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );
      const data = await response.json();
      setReportModal(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (e) { setReportModal("生成报告失败，请稍后再试。"); }
    setIsGenerating(false);
  };

  // 7. 指定道具解决新烦恼
  const handleAddSpecificWorry = async () => {
    if (!specificWorryInput.trim() || !selectedGadget) return;
    setIsAddingSpecific(true);

    const gadgetData = await callGemini(
      `用户想用这个道具解决烦恼：${specificWorryInput}`,
      "",
      selectedGadget.name // 强制使用该道具名
    );

    // 强制复用当前的 emoji 和 color，保持一致性
    const finalGadget: Gadget = { ...gadgetData, emoji: selectedGadget.emoji, color: selectedGadget.color };

    const newRecord: HistoryRecord = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      worry: specificWorryInput,
      gadget: finalGadget
    };

    setHistory(prev => [newRecord, ...prev]);
    setIsAddingSpecific(false);
    setSpecificWorryInput("");

    // 如果想要稍微延迟一下让用户看到结果
    // 这里我们直接保持在 Modal 状态，用户可以看到列表刷新了
  };

  // Helper: Get unique gadgets for collection
  const uniqueGadgets = Array.from(new Map(history.map(item => [item.gadget.name, item.gadget])).values());

  return (
    <div className="min-h-screen bg-blue-50 font-sans text-gray-800 flex justify-center items-center">
      <div className="w-full max-w-md h-[850px] bg-white shadow-2xl rounded-3xl overflow-hidden relative flex flex-col border-8 border-gray-800">

        {/* Status Bar */}
        <div className="bg-[#0096E1] text-white p-3 flex justify-between items-center z-20 shadow-md">
          <span className="font-bold text-sm">✨ 22世纪 Gemini Link</span>
          <div className="flex items-center space-x-2">
            <div className="flex items-center gap-1 bg-black/10 px-2 py-0.5 rounded-full">
              <span className="text-xs">🥞 {dorayakiCount}</span>
            </div>
            {user && (
              <button onClick={handleLogout} className="bg-white/20 p-1.5 rounded-full hover:bg-red-500 hover:text-white transition-colors" title="退出登录">
                <LogOut size={14} />
              </button>
            )}
          </div>
        </div>

        {/* --- SCREEN: LOGIN --- */}
        {screen === 'login' && (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#0096E1] p-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="w-[200%] h-[200%] border-[40px] border-white rounded-full absolute -top-1/2 -left-1/2 animate-spin-slow"></div>
            </div>
            <div className="z-10 bg-white p-8 rounded-2xl shadow-xl w-full text-center border-4 border-black transform transition-transform hover:scale-105 duration-300">
              <DoraemonHead size="lg" />
              <Bell />
              <h1 className="text-2xl font-black text-[#0096E1] mt-4 mb-2 tracking-tighter">解忧百宝袋</h1>
              <p className="text-gray-500 text-sm mb-6 flex items-center justify-center gap-1">
                Powered by <Sparkles size={12} className="text-yellow-400" /> Gemini AI
              </p>
              <form onSubmit={handleLogin} className="space-y-4">
                <input type="text" placeholder="你的名字 (如: 大雄)" className="w-full p-3 border-2 border-gray-200 rounded-xl text-center" required />
                <button type="submit" className="w-full bg-[#D91E18] text-white font-bold py-3 rounded-xl shadow-[0_4px_0_rgb(150,0,0)] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2">
                  <LogIn size={18} /> 打开抽屉
                </button>
              </form>
            </div>
          </div>
        )}

        {/* --- SCREEN: HOME --- */}
        {screen === 'home' && (
          <div className="flex-1 flex flex-col bg-white relative">
            <div className="p-6 bg-blue-50 rounded-b-[3rem] shadow-inner text-center">
              <DoraemonHead />
              <div className="bg-white border-2 border-black rounded-2xl p-4 mt-4 relative shadow-lg mx-4">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-t-2 border-l-2 border-black rotate-45"></div>
                <p className="text-[#0096E1] font-bold">{user?.name}君，今天遇到什么不开心的事了吗？</p>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-center">
              <label className="text-sm font-bold text-gray-400 mb-2 block uppercase tracking-wide">✨ 告诉哆啦A梦你的烦恼</label>
              <textarea
                className="w-full h-40 border-2 border-blue-100 rounded-2xl p-4 text-lg focus:border-[#0096E1] focus:ring-2 focus:ring-blue-100 focus:outline-none resize-none transition-all shadow-sm"
                placeholder="例如：被胖虎欺负了，不想去学校..."
                value={worryInput}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setWorryInput(e.target.value)}
              />
              <button
                onClick={handleSubmitWorry}
                disabled={!worryInput.trim()}
                className={`mt-6 w-full py-4 rounded-full font-black text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform
                  ${worryInput.trim() ? 'bg-[#0096E1] text-white shadow-blue-200 hover:scale-105 active:scale-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                <Sparkles size={20} /> 召唤道具！
              </button>
            </div>
          </div>
        )}

        {/* --- SCREEN: LOADING --- */}
        {screen === 'loading' && (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#0096E1]">
            <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center relative overflow-hidden border-4 border-black shadow-2xl">
              <div className="absolute bottom-[-10%] w-[120%] h-[60%] bg-white border-t-2 border-gray-200 rounded-[50%]"></div>
              <div className="absolute bottom-0 w-[80%] h-[50%] bg-white border-2 border-black rounded-b-full"></div>
              <div className="absolute top-[20%] animate-bounce">
                <div className="w-16 h-16 bg-white rounded-full border-2 border-black"></div>
              </div>
              <Sparkles className="absolute top-10 left-10 text-yellow-400 animate-spin" size={32} />
              <Sparkles className="absolute top-20 right-10 text-yellow-400 animate-pulse" size={24} />
            </div>
            <h2 className="mt-8 text-white text-xl font-bold animate-pulse text-center px-4">AI 正在百宝袋里翻找...<br /><span className="text-sm font-normal opacity-80">(分析烦恼 & 匹配道具)</span></h2>
          </div>
        )}

        {/* --- SCREEN: RESULT --- */}
        {screen === 'result' && currentGadget && (
          <div className="flex-1 flex flex-col bg-yellow-50 relative overflow-y-auto pb-20">
            <div className="absolute top-0 left-0 w-full h-64 bg-[#0096E1] rounded-b-[50%] z-0"></div>
            <div className="relative z-10 px-6 pt-8 text-center">
              <h3 className="text-yellow-300 font-black text-3xl drop-shadow-md animate-bounce">锵锵锵！</h3>

              <div className="bg-white rounded-3xl shadow-xl border-4 border-black mt-6 p-6 transform transition-all hover:rotate-1 relative group">
                <div className="absolute top-3 right-3 text-xs bg-gray-100 px-2 py-1 rounded-full font-bold flex items-center gap-1">
                  <Sparkles size={10} className="text-[#0096E1]" /> AI 生成
                </div>
                <div className={`w-32 h-32 mx-auto ${currentGadget.color || 'bg-blue-100'} rounded-full flex items-center justify-center text-6xl shadow-inner mb-4`}>
                  {currentGadget.emoji}
                </div>
                <h2 className="text-2xl font-black text-gray-800 mb-2">{currentGadget.name}</h2>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full font-bold mb-4">#{currentGadget.type}</span>
                <p className="text-gray-600 leading-relaxed mb-4">{currentGadget.description}</p>
              </div>

              <div className="flex items-start mt-6 gap-3">
                <div className="flex-shrink-0"><DoraemonHead /></div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border-2 border-black shadow-md text-left text-sm font-medium text-[#0096E1] w-full">
                  <p>{currentGadget.dialogue}</p>

                  {/* TTS Button */}
                  <button
                    onClick={handlePlayVoice}
                    disabled={isGenerating}
                    className={`mt-3 flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${isPlayingAudio ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-500 hover:bg-blue-200'}`}
                  >
                    {isGenerating ? <Loader size={14} className="animate-spin" /> : (isPlayingAudio ? <StopCircle size={14} /> : <Volume2 size={14} />)}
                    {isGenerating ? "生成语音中..." : (isPlayingAudio ? "停止播放" : "听哆啦A梦说")}
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <button onClick={() => { setScreen('home'); setWorryInput(""); setIsPlayingAudio(false); }} className="bg-green-500 text-white font-bold py-3 rounded-xl shadow-[0_4px_0_rgb(20,150,20)] active:translate-y-[4px] active:shadow-none transition-all">谢谢！</button>
                <button onClick={handleRegenerate} className="bg-[#D91E18] text-white font-bold py-3 rounded-xl shadow-[0_4px_0_rgb(150,0,0)] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1"><RefreshCw size={18} /> 换一个</button>
              </div>
            </div>
          </div>
        )}

        {/* --- SCREEN: HISTORY & REPORT --- */}
        {screen === 'history' && (
          <div className="flex-1 flex flex-col bg-gray-50 overflow-y-auto pb-20 relative">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-gray-800 flex items-center gap-2"><History className="text-[#0096E1]" /> 时光机记录</h2>

                {/* Generate Report Button */}
                <button
                  onClick={handleGenerateReport}
                  disabled={isGenerating || history.length === 0}
                  className="text-xs bg-indigo-500 text-white px-3 py-2 rounded-full font-bold shadow-md active:scale-95 transition-all flex items-center gap-1 disabled:opacity-50"
                >
                  {isGenerating ? <Loader size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  生成周报
                </button>
              </div>

              {/* Weekly Report Modal */}
              {reportModal && (
                <div className="mb-6 bg-white p-4 rounded-2xl border-2 border-indigo-200 shadow-lg relative animate-fade-in">
                  <button onClick={() => setReportModal(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"><Trash2 size={14} /></button>
                  <h3 className="text-indigo-600 font-bold mb-2 flex items-center gap-2"><FileText size={16} /> 大雄的成长报告</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{reportModal}</p>
                </div>
              )}

              <div className="space-y-4">
                {history.length === 0 ? (
                  <div className="text-center text-gray-400 py-10">还没有记录哦，快去和哆啦A梦聊聊吧！</div>
                ) : (
                  history.map((record) => (
                    <div key={record.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 relative group">
                      <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-blue-100 -z-10"></div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-[#0096E1] bg-blue-50 px-2 py-1 rounded-md">{record.date}</span>
                        <button onClick={() => handleDelete(record.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1"><Trash2 size={16} /></button>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-1 italic">"{record.worry}"</p>
                      <div className="flex items-center gap-3 bg-yellow-50 p-3 rounded-xl border border-yellow-100">
                        <div className="text-2xl">{record.gadget.emoji}</div>
                        <div>
                          <div className="font-bold text-gray-800 text-sm">{record.gadget.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1"><Sparkles size={10} /> AI 推荐</div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- SCREEN: COLLECTION --- */}
        {screen === 'collection' && (
          <div className="flex-1 flex flex-col bg-gray-50 overflow-y-auto pb-20 relative">
            <div className="p-6">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-xl font-black text-gray-800 flex items-center gap-2"><Grid className="text-[#0096E1]" /> 道具图鉴</h2>
                <span className="text-xs font-bold bg-[#D91E18] text-white px-2 py-1 rounded-full">{uniqueGadgets.length} / ∞</span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {uniqueGadgets.map((gadget, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedGadget(gadget)}
                    className="aspect-square bg-white rounded-xl shadow-sm border-2 border-gray-100 flex flex-col items-center justify-center p-2 hover:border-[#0096E1] hover:scale-105 transition-all cursor-pointer active:scale-95"
                  >
                    <div className="text-3xl mb-1">{gadget.emoji}</div>
                    <div className="text-[10px] text-center font-bold text-gray-600 leading-tight line-clamp-1">{gadget.name}</div>
                  </div>
                ))}
                {/* Lock Placeholders */}
                {[...Array(Math.max(0, 9 - uniqueGadgets.length))].map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center opacity-50 border border-gray-100">
                    <div className="text-2xl text-gray-300">🔒</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gadget Detail Modal Overlay */}
            {selectedGadget && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-3xl w-full max-w-sm max-h-[80%] flex flex-col shadow-2xl overflow-hidden relative animate-slide-up">

                  {/* Modal Header */}
                  <div className={`p-4 ${selectedGadget.color || 'bg-blue-100'} flex justify-between items-start relative overflow-hidden`}>
                    <div className="absolute top-[-20%] right-[-10%] text-9xl opacity-10 select-none pointer-events-none">{selectedGadget.emoji}</div>
                    <div className="flex items-center gap-3 z-10">
                      <div className="text-4xl bg-white p-2 rounded-xl shadow-sm">{selectedGadget.emoji}</div>
                      <div>
                        <h3 className="font-black text-lg text-gray-800">{selectedGadget.name}</h3>
                        <span className="text-xs bg-white/60 px-2 py-0.5 rounded-full font-bold text-gray-600">#{selectedGadget.type}</span>
                      </div>
                    </div>
                    <button onClick={() => setSelectedGadget(null)} className="z-10 bg-white/40 hover:bg-white p-1 rounded-full transition-colors"><X size={20} /></button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-4 overflow-y-auto flex-1">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">说明书</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100 mb-6 leading-relaxed">
                      {selectedGadget.description}
                    </p>

                    {/* Add New Worry Section */}
                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-[#0096E1] uppercase tracking-wide mb-2 flex items-center gap-1">
                        <Plus size={12} /> 用这个道具解决新烦恼
                      </h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="比如：想去火星玩..."
                          className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-[#0096E1] focus:outline-none"
                          value={specificWorryInput}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setSpecificWorryInput(e.target.value)}
                        />
                        <button
                          onClick={handleAddSpecificWorry}
                          disabled={isAddingSpecific || !specificWorryInput.trim()}
                          className="bg-[#0096E1] text-white px-3 py-2 rounded-lg disabled:opacity-50"
                        >
                          {isAddingSpecific ? <Loader size={16} className="animate-spin" /> : <ChevronRight size={16} />}
                        </button>
                      </div>
                    </div>

                    {/* History List for this gadget */}
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">解忧记录</h4>
                    <div className="space-y-2">
                      {history.filter(h => h.gadget.name === selectedGadget.name).length === 0 ? (
                        <p className="text-xs text-gray-400 italic">暂无记录</p>
                      ) : (
                        history.filter(h => h.gadget.name === selectedGadget.name).map(record => (
                          <div key={record.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-100 group">
                            <div className="truncate flex-1">
                              <div className="text-xs text-gray-400">{record.date}</div>
                              <div className="text-sm text-gray-700 truncate">{record.worry}</div>
                            </div>
                            <button
                              onClick={() => handleDelete(record.id)}
                              className="text-gray-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- NAVBAR --- */}
        {screen !== 'login' && screen !== 'loading' && (
          <div className="bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-20 absolute bottom-0 w-full rounded-b-[1.5rem]">
            <button onClick={() => setScreen('home')} className={`flex flex-col items-center gap-1 ${['home', 'result'].includes(screen) ? 'text-[#0096E1]' : 'text-gray-400'}`}><Home size={24} strokeWidth={['home', 'result'].includes(screen) ? 3 : 2} /><span className="text-[10px] font-bold">首页</span></button>
            <button onClick={() => setScreen('history')} className={`flex flex-col items-center gap-1 ${screen === 'history' ? 'text-[#0096E1]' : 'text-gray-400'}`}><History size={24} strokeWidth={screen === 'history' ? 3 : 2} /><span className="text-[10px] font-bold">回忆</span></button>
            <button onClick={() => setScreen('collection')} className={`flex flex-col items-center gap-1 ${screen === 'collection' ? 'text-[#0096E1]' : 'text-gray-400'}`}><Grid size={24} strokeWidth={screen === 'collection' ? 3 : 2} /><span className="text-[10px] font-bold">图鉴</span></button>
          </div>
        )}

      </div>
    </div>
  );
}

export default DoraemonApp;
