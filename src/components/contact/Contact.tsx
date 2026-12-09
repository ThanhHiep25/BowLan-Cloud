'use client';

import { MessageCircle, Send, Phone, Mail, X } from 'lucide-react';
import { useState } from 'react';

const Contact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactMethods = [
    {
      id: 'telegram',
      name: 'Telegram',
      icon: Send,
      iconColor: 'text-sky-400',
      url: 'https://t.me/Bowlan',
      ariaLabel: 'Liên hệ với BowlanCloud qua Telegram',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: Phone,
      iconColor: 'text-green-400',
      url: 'https://wa.me/84937349707',
      ariaLabel: 'Liên hệ với BowlanCloud qua WhatsApp',
    },
    {
      id: 'zalo',
      name: 'Zalo',
      icon: MessageCircle,
      iconColor: 'text-cyan-400',
      url: 'https://zalo.me/0937349707',
      ariaLabel: 'Liên hệ với BowlanCloud qua Zalo',
    },
    {
      id: 'email',
      name: 'Email',
      icon: Mail,
      iconColor: 'text-[#f97316]',
      url: 'mailto:support@bowlan.net',
      ariaLabel: 'Gửi email đến BowlanCloud',
    },
  ];

  return (
    <div
      className="fixed bottom-6 right-6 z-50 hidden lg:flex flex-col items-end gap-3"
      role="region"
      aria-label="Liên hệ hỗ trợ khách hàng"
    >
      {isOpen && (
        <div id="contact-menu" className="flex flex-col items-end gap-2.5">
          {contactMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <a
                key={method.id}
                href={method.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={method.ariaLabel}
                className="group flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#111111]/95 backdrop-blur-md border border-white/10 hover:border-[#f97316]/50 text-slate-200 hover:text-white shadow-xl transition-all duration-200 hover:-translate-x-1"
              >
                <span className="text-xs font-medium">{method.name}</span>
                <IconComponent className={`w-4 h-4 ${method.iconColor}`} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-[#f97316] hover:bg-[#ea580c] text-white flex items-center justify-center shadow-lg shadow-[#f97316]/30 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Đóng menu liên hệ' : 'Mở menu liên hệ'}
        aria-controls="contact-menu"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default Contact;
