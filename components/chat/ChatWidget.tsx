'use client';
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, RotateCcw } from 'lucide-react';
import { ChatMessage } from '@/types';
import api from '@/lib/api';

const SOFIA_AVATAR = "https://api.dicebear.com/7.x/lorelei/svg?seed=Sofia&backgroundColor=ca8a04";

interface ChatMessageWithTime extends ChatMessage {
  time: string;
}

function TypingIndicator() {
  return (
    <div className="flex justify-start items-end gap-2">
      <img src={SOFIA_AVATAR} alt="Sofia" className="w-7 h-7 rounded-full shrink-0" />
      <div className="bg-gray-100 px-3 py-2 rounded-xl rounded-bl-none flex gap-1 items-center">
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageWithTime[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const getTime = () =>
    new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const resetChat = () => {
    setMessages([]);
    setInput('');
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessageWithTime = {
      role: 'user',
      content: input,
      time: getTime(),
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/api/chat', {
        message: input,
        history: messages.map(({ role, content }) => ({ role, content })),
      });
      setMessages([
        ...newMessages,
        { role: 'assistant', content: res.data.response, time: getTime() },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: 'Desculpe, erro ao conectar com a IA.', time: getTime() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-yellow-600 hover:bg-yellow-700 text-white p-4 rounded-full shadow-lg transition z-50"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {open && (
        <div
          className="fixed bottom-20 right-6 w-80 bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-100"
          style={{ height: '460px' }}
        >
          {/* Header */}
          <div className="bg-[#1a2744] text-white p-4 rounded-t-2xl flex items-center gap-3">
            <img src={SOFIA_AVATAR} alt="Sofia" className="w-9 h-9 rounded-full shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-sm">Sofia</p>
              <p className="text-xs text-gray-300">Assistente SI Imobiliária</p>
            </div>
            <button
              onClick={resetChat}
              title="Reiniciar conversa"
              className="text-gray-400 hover:text-white transition p-1 rounded-lg hover:bg-white/10"
            >
              <RotateCcw size={15} />
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="flex flex-col items-center pt-6 gap-2">
                <img src={SOFIA_AVATAR} alt="Sofia" className="w-12 h-12 rounded-full shrink-0" />
                <p className="text-gray-500 text-xs text-center">
                  Olá! Sou a <span className="font-semibold text-[#1a2744]">Sofia</span>, sua assistente imobiliária.
                  <br />Como posso ajudar?
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <img src={SOFIA_AVATAR} alt="Sofia" className="w-7 h-7 rounded-full shrink-0" />
                )}
                <div className="flex flex-col gap-0.5 max-w-[75%]">
                  <div
                    className={`px-3 py-2 rounded-xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-yellow-600 text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className={`text-[10px] text-gray-400 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Digite sua mensagem..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-yellow-600 text-white p-2 rounded-lg hover:bg-yellow-700 transition disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}