import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck, Send, Sparkles, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/content';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  cta?: { label: string; to: string };
}

const QUICK_REPLIES = [
  'Custom hamper quote',
  'Corporate bulk pricing',
  'Send photo for print',
  'Delivery timeline',
];

function nowTime(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildDummyReply(input: string): { text: string; cta?: { label: string; to: string } } {
  const q = input.toLowerCase();
  if (q.includes('corporate') || q.includes('bulk')) {
    return {
      text: `We craft logo-engraved corporate suites from 10 to 5,000+ kits with GST invoicing & Pan-India dispatch. Share your quantity & budget in our Custom Solutions Studio!`,
      cta: { label: 'Open Custom Studio →', to: '/custom-solutions?type=corporate-branding' },
    };
  }
  if (q.includes('custom') || q.includes('hamper')) {
    return {
      text: `We can curate a bespoke hamper around your recipient & budget! Use code PRESENT10 for 10% off or build your custom brief here:`,
      cta: { label: 'Build Custom Gift →', to: '/custom-solutions' },
    };
  }
  if (q.includes('photo') || q.includes('print')) {
    return {
      text: `You can upload your photo directly on any gift page before adding to bag, or email high-res images with your Order ID to ${BUSINESS_INFO.email}.`,
      cta: { label: 'Browse Gifts →', to: '/shop' },
    };
  }
  if (q.includes('delivery') || q.includes('time') || q.includes('track')) {
    return {
      text: `Orders craft within 24–48 hrs at our Mahavir Enclave, Delhi studio. Delivery takes 1–2 days in Delhi NCR and 3–5 days Pan-India (Free above ₹1,499!).`,
      cta: { label: 'Check Shipping Info →', to: '/shipping-returns' },
    };
  }
  return {
    text: `Thanks for messaging PRESENTIQUE™! Our Delhi studio team (${BUSINESS_INFO.email}) has noted your message. Meanwhile, explore our trending gifts or request a custom solution:`,
    cta: { label: 'Explore Trending Gifts →', to: '/shop' },
  };
}

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 1,
      sender: 'bot',
      text: 'Namaste! Welcome to PRESENTIQUE™ (Gifts • Prints • More). Looking for a personalized gift, photo cube, or custom hamper?',
      time: nowTime(),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
      time: nowTime(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = buildDummyReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: reply.text,
          time: nowTime(),
          cta: reply.cta,
        },
      ]);
      setTyping(false);
    }, 550);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 print:hidden">
      {/* Interactive Dummy WhatsApp Chat Window */}
      {open && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-[360px] rounded-3xl overflow-hidden shadow-2xl border border-[#2B1B17]/15 bg-[#ECE5DD] animate-pop-in"
          role="dialog"
          aria-label="PRESENTIQUE WhatsApp Concierge"
        >
          {/* WhatsApp Header */}
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <img
                  src="/images/presentique-logo.jpg"
                  alt="PRESENTIQUE"
                  className="w-10 h-10 rounded-full object-contain bg-white p-0.5"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#075E54]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate flex items-center gap-1">
                  PRESENTIQUE Studio
                  <Sparkles className="w-3.5 h-3.5 text-[#F0CFC0] shrink-0" />
                </p>
                <p className="text-[11px] text-white/80 truncate">
                  Online • Demo Concierge Chat
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="h-72 overflow-y-auto p-3.5 space-y-2.5 bg-[#EFEAE2]"
          >
            <div className="text-center">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/80 text-[10px] text-[#6B534B] font-medium shadow-2xs">
                Simulated WhatsApp Preview
              </span>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#D9FDD3] text-[#111B21] rounded-tr-xs'
                      : 'bg-white text-[#111B21] rounded-tl-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.cta && (
                    <Link
                      to={msg.cta.to}
                      onClick={() => setOpen(false)}
                      className="inline-block mt-2 font-bold text-[#075E54] hover:underline"
                    >
                      {msg.cta.label}
                    </Link>
                  )}
                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-[#667781]">
                    <span>{msg.time}</span>
                    {msg.sender === 'user' && (
                      <CheckCheck className="w-3 h-3 text-[#53BDEB]" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-tl-xs px-3.5 py-2 text-xs text-[#667781] shadow-2xs">
                  PRESENTIQUE Studio is typing...
                </div>
              </div>
            )}
          </div>

          {/* Quick-Reply Chips */}
          <div className="px-3 py-2 bg-[#F7F5F2] border-t border-black/5 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-white border border-[#075E54]/25 text-[#075E54] text-[11px] font-semibold whitespace-nowrap hover:bg-[#075E54] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-[#F0F2F5] flex items-center gap-2 border-t border-black/5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3.5 py-2 rounded-full bg-white text-xs text-[#111B21] outline-none border border-black/10 focus:border-[#075E54]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#075E54] text-white flex items-center justify-center hover:bg-[#0B786B] transition-colors cursor-pointer shrink-0"
              aria-label="Send WhatsApp message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group relative flex items-center gap-2.5 pl-3.5 pr-3.5 sm:pr-4 py-3 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:bg-[#20BD5A] hover:scale-105 transition-all cursor-pointer ring-2 ring-white"
        aria-label="Open WhatsApp gift concierge"
      >
        {/* Official WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.67L2.55 29.45l6.957-1.824A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.333 23.36 29.333 16S23.367 2.667 16.004 2.667zm7.752 18.856c-.327.92-1.91 1.758-2.64 1.863-.672.099-1.522.141-2.456-.154-.566-.18-1.292-.419-2.215-.819-3.898-1.682-6.444-5.612-6.64-5.873-.195-.261-1.584-2.108-1.584-4.022 0-1.913.998-2.852 1.352-3.241.354-.389.772-.486 1.03-.486.258 0 .515.002.74.014.238.012.557-.09.871.665.327.78 1.11 2.711 1.207 2.907.097.195.161.424.032.685-.129.261-.194.424-.387.652-.194.228-.407.509-.58.684-.193.195-.394.407-.17.798.225.391 1 1.65 2.148 2.674 1.477 1.318 2.722 1.727 3.109 1.922.386.195.612.163.837-.098.225-.261.965-1.127 1.222-1.515.258-.389.515-.324.869-.195.354.13 2.25 1.061 2.637 1.256.386.195.644.293.74.456.097.163.097.943-.23 1.863z" />
        </svg>
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          WhatsApp Us
        </span>
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#5B1424] ring-2 ring-white animate-pulse" />
        )}
      </button>
    </div>
  );
};
