import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Minus, Send, User, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppState } from '../state/AppStateContext';
import type { TranslationKey } from '../locales/en';

const POPULAR_QA: Array<{ qKey: TranslationKey; aKey: TranslationKey }> = [
  { qKey: 'chat.q1', aKey: 'chat.a1' },
  { qKey: 'chat.q2', aKey: 'chat.a2' },
  { qKey: 'chat.q3', aKey: 'chat.a3' },
  { qKey: 'chat.q4', aKey: 'chat.a4' },
  { qKey: 'chat.q5', aKey: 'chat.a5' },
];

export const SupportChatWidget: React.FC = () => {
  const { t, locale } = useLanguage();
  const {
    chatOpen,
    setChatOpen,
    chatMode,
    setChatMode,
    aiMessages,
    humanMessages,
    sendChatMessage,
  } = useAppState();

  const [input, setInput] = useState('');
  const listEndRef = useRef<HTMLDivElement>(null);

  const activeMessages = chatMode === 'ai' ? aiMessages : humanMessages;

  useEffect(() => {
    if (!chatOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatOpen, setChatOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatMessage(input);
    setInput('');
  };

  const handleQuickChip = (qKey: TranslationKey, aKey: TranslationKey) => {
    // Load both EN and MY versions for bot reply so switching languages keeps sample replies readable
    import('../locales/en').then(({ en }) => {
      import('../locales/my').then(({ my }) => {
        sendChatMessage(t(qKey), { en: en[aKey], my: my[aKey] });
      });
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {!chatOpen ? (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label={t('chat.launcherLabel')}
          className="h-12 px-4 rounded-full bg-[#1D1D1F] text-white shadow-lg hover:bg-[#333338] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-medium hidden sm:inline">{t('chat.title')}</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label={t('chat.title')}
          className="w-[calc(100vw-2rem)] sm:w-[370px] max-h-[78vh] bg-white rounded-2xl border border-[#E9E6E8] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#1D1D1F] text-white flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold">{t('chat.title')}</h2>
              <p className="text-[10px] text-white/75">{t('demo.badge')}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label={t('chat.minimize')}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label={t('chat.close')}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 2-Tab Mode Switcher */}
          <div className="p-1.5 bg-[#F8F7F6] border-b border-[#E9E6E8] grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setChatMode('ai')}
              aria-pressed={chatMode === 'ai'}
              className={`min-h-[36px] px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                chatMode === 'ai'
                  ? 'bg-white text-[#1D1D1F] border border-[#E9E6E8] shadow-2xs'
                  : 'text-[#6C676B] hover:text-[#1D1D1F]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#A600A5]" aria-hidden="true" />
              <span>{t('chat.ai')}</span>
            </button>
            <button
              type="button"
              onClick={() => setChatMode('human')}
              aria-pressed={chatMode === 'human'}
              className={`min-h-[36px] px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                chatMode === 'human'
                  ? 'bg-white text-[#1D1D1F] border border-[#E9E6E8] shadow-2xs'
                  : 'text-[#6C676B] hover:text-[#1D1D1F]'
              }`}
            >
              <User className="w-3.5 h-3.5 text-[#047A3C]" aria-hidden="true" />
              <span>{t('chat.human')}</span>
            </button>
          </div>

          {/* Demo Caveat */}
          <div className="px-3.5 py-2 bg-[#F5F1EC] border-b border-[#E9E6E8] text-[11px] text-[#3F3B40] leading-snug">
            {t('chat.demoStatus')}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 min-h-[240px] max-h-[340px] bg-white">
            {/* Mode Welcome Message */}
            <div className="p-3 rounded-xl bg-[#F8F7F6] border border-[#E9E6E8] text-xs text-[#3F3B40] leading-relaxed">
              {chatMode === 'ai' ? t('chat.aiWelcome') : t('chat.humanWelcome')}
            </div>

            {/* Popular Questions Chips */}
            {chatMode === 'ai' && activeMessages.length === 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-[#6C676B]">{t('chat.popularQuestions')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_QA.map((item) => (
                    <button
                      key={item.qKey}
                      type="button"
                      onClick={() => handleQuickChip(item.qKey, item.aKey)}
                      className="text-left px-2.5 py-1.5 rounded-lg border border-[#E9E6E8] bg-white hover:border-[#1D1D1F] text-[11px] text-[#1D1D1F] transition-colors cursor-pointer"
                    >
                      {t(item.qKey)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conversation History */}
            {activeMessages.map((msg) => {
              const displayBody =
                msg.sender === 'bot' && msg.localizedContent
                  ? msg.localizedContent[locale]
                  : msg.text;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#F8F7F6] border border-[#E9E6E8] text-[#1D1D1F]'
                    }`}
                  >
                    {displayBody}
                  </div>
                  <span className="mt-0.5 text-[10px] text-[#6C676B] tabular-nums">{msg.timestamp}</span>
                </div>
              );
            })}
            <div ref={listEndRef} />
          </div>

          {/* Composer */}
          <form onSubmit={handleSend} className="p-2.5 border-t border-[#E9E6E8] bg-white flex items-center gap-2">
            <label htmlFor="chat-composer" className="sr-only">
              {t('chat.inputPlaceholder')}
            </label>
            <input
              id="chat-composer"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat.inputPlaceholder')}
              className="flex-1 h-10 px-3 rounded-lg border border-[#E9E6E8] bg-[#F8F7F6] text-xs text-[#1D1D1F] focus:bg-white focus:border-[#1D1D1F]"
            />
            <button
              type="submit"
              aria-label={t('chat.send')}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-lg bg-[#1D1D1F] text-white flex items-center justify-center disabled:opacity-40 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
