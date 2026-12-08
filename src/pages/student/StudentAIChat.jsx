import React, { useState } from 'react';
import { ClockRewind, Plus, XClose, MessageChatCircle } from '@untitledui/icons';
import { AnimatePresence, motion } from 'motion/react';
import { AIChatInput } from '../../components/ui/ai-chat-input';
import { ShaderBackground } from '../../components/ui/adisyon-shader';
import { Particles } from '../../components/ui/Particles';

const INITIAL_CHATS = [
  {
    id: 'c1',
    title: 'حل تمرین مشتق توابع مرکب',
    time: 'امروز، ۱۴:۲۰',
    messages: [
      { id: 'm1', role: 'user', text: 'قاعده مشتق‌گیری زنجیره‌ای رو با یک مثال ساده توضیح بده؟' },
      {
        id: 'm2',
        role: 'assistant',
        text: 'در قاعده زنجیره‌ای اگر y = f(g(x)) داشته باشیم، ابتدا از تابع بیرونی مشتق می‌گیریم و در مشتق تابع درونی ضرب می‌کنیم. مثال: مشتق (3x+2)^4 برابر 12(3x+2)^3 می‌شود.',
      },
    ],
  },
  {
    id: 'c2',
    title: 'خلاصه فصل ۲ فیزیک — حرکت',
    time: 'دیروز',
    messages: [
      { id: 'm3', role: 'user', text: 'فرمول‌های مهم حرکت با شتاب ثابت رو دسته‌بندی کن.' },
      {
        id: 'm4',
        role: 'assistant',
        text: 'معادلات حرکت با شتاب ثابت: v = v₀ + at و Δx = v₀t + ½at² و v² - v₀² = 2aΔx.',
      },
    ],
  },
  {
    id: 'c3',
    title: 'برنامه مرور امتحان میان‌ترم',
    time: '۳ روز پیش',
    messages: [],
  },
];

function StudentAIChat() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(null);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  const handleNewChat = () => {
    setActiveChatId(null);
    setHistoryOpen(false);
  };

  const handleSend = (text, options) => {
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    const aiReply = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: `پاسخ هوشمند کلاس‌یار برای «${text}»${options.think ? ' (با تحلیل Think)' : ''}${
        options.deepSearch ? ' (با جست‌وجوی عمیق)' : ''
      }:\n\nراه‌حل گام‌به‌گام و نکات کلیدی این مبحث آماده است. اگر تمرین مشابه بیشتری می‌خواهی، همین‌جا بگو!`,
    };

    if (!activeChat) {
      const newId = `c-${Date.now()}`;
      const newChat = {
        id: newId,
        title: text.slice(0, 32) + (text.length > 32 ? '...' : ''),
        time: 'الان',
        messages: [userMsg, aiReply],
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newId);
    } else {
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat.id ? { ...c, time: 'الان', messages: [...c.messages, userMsg, aiReply] } : c
        )
      );
    }
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <div className="fixed inset-0 z-0 bg-gray-100 dark:bg-gray-900 pointer-events-none">
        <ShaderBackground className="absolute inset-0 opacity-55 dark:opacity-35 pointer-events-none" />
      </div>

      {/* Left-side Toggle Icon (hidden drawer by default) */}
      <button
        type="button"
        onClick={() => setHistoryOpen(true)}
        aria-label="باز کردن تاریخچه چت‌ها"
        title="تاریخچه چت‌ها"
        className="fixed left-5 top-24 z-20 w-10 h-10 rounded-full bg-white/85 dark:bg-gray-800/85 backdrop-blur-md border border-gray-200/80 dark:border-gray-700/60 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 hover:border-violet-400 transition cursor-pointer"
      >
        <ClockRewind className="size-[18px]" />
      </button>

      {/* Collapsible Left Chat History Drawer */}
      <AnimatePresence>
        {historyOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setHistoryOpen(false)}
              className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
            />
            <motion.aside
              dir="rtl"
              aria-label="تاریخچه چت‌ها"
              initial={{ x: '-110%', opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-110%', opacity: 0.6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed left-3 top-3 bottom-3 z-50 w-72 rounded-[28px] bg-white/85 dark:bg-[#1c1d1f]/85 backdrop-blur-2xl backdrop-saturate-150 border border-black/8 dark:border-white/15 shadow-2xl p-4 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200/70 dark:border-gray-700/60">
                <span className="font-bold text-sm text-gray-800 dark:text-gray-100">تاریخچه چت‌ها</span>
                <button
                  type="button"
                  onClick={() => setHistoryOpen(false)}
                  aria-label="بستن تاریخچه"
                  className="w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700/60 flex items-center justify-center text-gray-500 dark:text-gray-400 cursor-pointer"
                >
                  <XClose className="size-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleNewChat}
                className="w-full py-2.5 px-4 rounded-2xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm shadow-violet-500/20 transition cursor-pointer mb-4"
              >
                <Plus className="size-4" />
                <span>گفت‌وگوی جدید</span>
              </button>

              <div className="flex-1 overflow-y-auto space-y-1.5">
                {chats.map((chat) => {
                  const isActive = chat.id === activeChatId;
                  return (
                    <button
                      key={chat.id}
                      type="button"
                      onClick={() => {
                        setActiveChatId(chat.id);
                        setHistoryOpen(false);
                      }}
                      className={`w-full text-right p-3 rounded-xl flex items-start gap-2.5 transition cursor-pointer ${
                        isActive
                          ? 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/25'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <MessageChatCircle className="size-[15px] mt-0.5 shrink-0 opacity-70" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{chat.title}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{chat.time}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Centered Area */}
      <main className="relative z-10 grow flex flex-col items-center justify-center px-4 pt-20 pb-10">
        {(!activeChat || activeChat.messages.length === 0) && (
          <div className="relative z-0 flex items-end justify-center w-full max-w-[680px] aspect-[680/230] max-h-[230px] -mb-6 sm:-mb-10 md:-mb-12 overflow-hidden">
            <div className="ai-klasyar-wordmark w-full">
              <Particles text="کلاس‌یار" reach={52} force={26} grain="Fine" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] max-h-24 backdrop-blur-[4px] ai-klasyar-blur-bottom"
            />
          </div>
        )}

        {activeChat && activeChat.messages.length > 0 && (
          <div dir="rtl" className="w-full max-w-3xl space-y-3 max-h-[52vh] overflow-y-auto px-1 mb-6">
            {activeChat.messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-violet-500 text-white rounded-tr-sm'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-tl-sm border border-gray-200/70 dark:border-gray-700/60 shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="relative z-10 w-full flex justify-center">
          <AIChatInput onSend={handleSend} />
        </div>
      </main>
    </div>
  );
}

export default StudentAIChat;
