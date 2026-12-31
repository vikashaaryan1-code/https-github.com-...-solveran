'use client';

import { useState } from 'react';
import { MessageSquare, PhoneCall, Send, Sparkles, X, Volume2, Mail } from 'lucide-react';
import { MOCK_PROPERTIES, formatCurrency } from '@/data/mockProperties';
import { dispatchOutreach } from '@/lib/api';

interface ChatMsg {
  sender: 'USER' | 'AI';
  text: string;
}

export function WhatsAppAgentWidget() {
  const [open, setOpen] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'AI',
      text: 'Namaste / Hello! I am SOLVÉRAN® 24x7 Autonomous AI Concierge. Ask me for properties or click the Phone icon for an instant AI Voice Call.',
    },
  ]);

  const startAiVoiceCall = () => {
    setVoiceActive(true);
    const spokenText =
      'Hello, this is SOLVÉRAN Global Realty Group Autonomous Voice Agent. I can qualify your budget, show Ready to Move villas in Dubai or Mumbai, and book your visit automatically.';
    setMessages((prev) => [
      ...prev,
      { sender: 'AI', text: `📞 [AI Voice Call Started] "${spokenText}"` },
    ]);
    dispatchOutreach({
      channel: 'VOICE_CALL',
      recipientName: 'Live Web Visitor',
      recipientContact: 'WebRTC / AI Voice',
      subjectOrScript: spokenText,
      propertyTitle: 'SOLVÉRAN® Global Portfolio',
      countryCode: 'AE',
    }).catch(() => undefined);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spokenText);
      utter.rate = 1.0;
      utter.onend = () => setVoiceActive(false);
      window.speechSynthesis.speak(utter);
    }
  };

  const sendEmailDossier = () => {
    dispatchOutreach({
      channel: 'EMAIL',
      recipientName: 'Web Concierge Client',
      recipientContact: 'client@solveran.global',
      subjectOrScript: 'SOLVÉRAN® Private Estates Brochure, 4D Glass Tour & ROI Dossier sent.',
      propertyTitle: 'SOLVÉRAN® Global Portfolio',
      countryCode: 'AE',
    }).catch(() => undefined);
    setMessages((prev) => [
      ...prev,
      {
        sender: 'AI',
        text: '✉️ [Email Dossier Sent] Dispatched official SOLVÉRAN® Brochure, 4D Glass Tour link & RERA/DLD report.',
      },
    ]);
  };

  const handleSend = () => {
    const q = input.trim();
    if (!q) return;

    const lower = q.toLowerCase();
    const match =
      MOCK_PROPERTIES.find((p) =>
        `${p.city} ${p.title} ${p.countryCode}`.toLowerCase().includes(
          lower.includes('dubai')
            ? 'dubai'
            : lower.includes('mumbai')
            ? 'mumbai'
            : lower.includes('london')
            ? 'london'
            : lower.includes('miami')
            ? 'miami'
            : 'dubai'
        )
      ) ?? MOCK_PROPERTIES[0];

    const aiReply = `Matched (${match.countryCode}): "${match.title}" at ${formatCurrency(
      match.priceAmount,
      match.currency
    )}. Status: ${match.availabilityStatus} | Verification: ${match.verificationStatus}. You can reserve it online or offline anytime!`;

    setMessages((prev) => [
      ...prev,
      { sender: 'USER', text: q },
      { sender: 'AI', text: aiReply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#0D0F14] px-5 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-[#C89B3C]/70 transition hover:scale-105"
        >
          <MessageSquare className="h-4 w-4 text-[#E8C97A]" />
          24×7 AI Chat &amp; Voice Call
        </button>
      ) : (
        <div className="flex h-[430px] w-80 flex-col overflow-hidden rounded-2xl border border-[#C89B3C]/40 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-[#0D0F14] px-4 py-3 text-white">
            <div className="flex items-center gap-2 text-xs font-bold text-[#E8C97A]">
              <Sparkles className="h-4 w-4 text-[#C89B3C]" />
              SOLVÉRAN® AI Chat &amp; Voice
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={sendEmailDossier}
                className="flex items-center gap-1 rounded-full border border-[#C89B3C]/50 bg-white/10 px-2 py-1 text-[10px] font-bold text-[#E8C97A] hover:bg-white/20"
                title="Send Automated Email Dossier"
              >
                <Mail className="h-3 w-3" /> Email
              </button>
              <button
                onClick={startAiVoiceCall}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                  voiceActive ? 'bg-emerald-500 text-white' : 'bg-[#C89B3C] text-[#0D0F14]'
                }`}
                title="Trigger Autonomous AI Voice Call"
              >
                {voiceActive ? <Volume2 className="h-3 w-3" /> : <PhoneCall className="h-3 w-3" />}
                {voiceActive ? 'Speaking...' : 'AI Call'}
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close chat">
                <X className="h-4 w-4 text-slate-300 hover:text-white" />
              </button>
            </div>
          </div>
          <div className="flex-1 space-y-2.5 overflow-y-auto bg-[#FAF8F4] p-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  m.sender === 'USER'
                    ? 'ml-auto bg-[#0D0F14] text-[#E8C97A]'
                    : 'border border-[#C89B3C]/20 bg-white text-[#0D0F14] shadow-xs'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200 p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask in English or Hindi..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-[#0D0F14] focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="rounded-lg bg-[#0D0F14] p-2 text-[#E8C97A] hover:bg-[#151922]"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
