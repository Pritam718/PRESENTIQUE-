import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/content';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Message received! Our Delhi team will reply shortly.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
          Get in Touch
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2B1B17] mt-1">
          We Would Love to Hear From You
        </h1>
        <p className="text-sm sm:text-base text-[#6B534B] mt-2">
          Questions about photo resolution, urgent Delhi NCR dispatch, or custom gifting? Reach our studio directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-[#2B1B17] text-[#FFF8F4] space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">PRESENTIQUE Studio</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F0CFC0] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-[#FFF8F4]/80">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#F0CFC0] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-[#F0CFC0] hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F0CFC0] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Studio Hours</p>
                  <p className="text-[#FFF8F4]/80">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15">
              <p className="text-xs text-[#FFF8F4]/80 mb-3">
                Looking for a custom hamper or corporate bulk quotation?
              </p>
              <Link
                to="/custom-solutions"
                className="inline-block px-5 py-2.5 rounded-full bg-[#D49B7E] text-[#2B1B17] text-xs font-bold hover:bg-[#F0CFC0]"
              >
                Open Custom Solutions Studio →
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="p-8 rounded-3xl bg-white border border-[#D49B7E] text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h2 className="font-display text-3xl font-bold text-[#2B1B17]">
                Thank You, {name}!
              </h2>
              <p className="text-sm text-[#6B534B]">
                Your inquiry has been logged. For urgent attachments, feel free to email{' '}
                <strong>{BUSINESS_INFO.email}</strong> directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
                className="px-6 py-2.5 rounded-full bg-[#2B1B17] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B1B17]/10 shadow-sm space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#2B1B17]">Send a Message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-4 py-3 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email *"
                  className="px-4 py-3 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject (e.g. Order Inquiry / Custom Gift Question) *"
                className="w-full px-4 py-3 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
              />
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#F0CFC0]" /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
