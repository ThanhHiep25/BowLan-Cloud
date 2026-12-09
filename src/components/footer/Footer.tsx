import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const serviceLinks = [
  { label: 'Cloud Server', href: '/pages/products?tab=Cloud%20Server' },
  { label: 'Private Proxy', href: '/pages/products?tab=Proxy%20Server' },
  { label: 'Thuê Máy Chủ Vật Lý', href: '/pages/products?tab=M%C3%A1y%20ch%E1%BB%A7%20v%E1%BA%ADt%20l%C3%BD' },
  { label: 'Anti-DDoS', href: '/pages/products?tab=Anti-DDoS' },
];

const supportLinks = [
  { label: 'Liên hệ hỗ trợ', href: '/pages/contact' },
  { label: 'Cam kết dịch vụ', href: '/pages/commitment' },
  { label: 'Chính sách hoàn tiền', href: '/pages/refund' },
  { label: 'Tài liệu API Developer', href: '/pages/partners#api' },
  { label: 'Trạng thái hệ thống', href: '/pages/status' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook },
  { label: 'Zalo', href: 'https://zalo.me/0937349707', icon: MessageCircle },
  { label: 'Telegram', href: 'https://t.me/Bowlan', icon: Send },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#070707] border-t border-white/10 pt-14 md:pt-16 pb-24 lg:pb-10 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(249,115,22,0.5), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center space-x-2.5 mb-4">
              <Image src="/logo.png" alt="BowlanCloud Logo" width={32} height={32} className="w-8 h-8 object-contain" />
              <span className="text-2xl font-bold text-white tracking-tight">
                Bowlan<span className="text-orange-400">Cloud</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed max-w-sm">
              Nhà cung cấp giải pháp hạ tầng Cloud Server, Máy chủ vật lý, Proxy và Anti-DDoS hiệu năng cao tại Việt Nam.
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-[#f97316]/50 hover:bg-white/10 flex items-center justify-center transition-all"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-5">Dịch vụ</h3>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-5">Hỗ trợ & Tài liệu</h3>
            <ul className="space-y-3">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-5">Liên hệ</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#f97316] shrink-0 mt-1" />
                <span className="text-slate-400 leading-relaxed">Phường Lái Thiêu, Thành Phố Hồ Chí Minh</span>
              </li>
              <li>
                <a href="tel:0937349707" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 text-[#f97316] shrink-0" />
                  <span className="font-semibold">0937.349.707</span>
                </a>
              </li>
              <li>
                <a href="mailto:support@bowlan.net" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 text-[#f97316] shrink-0" />
                  <span>support@bowlan.net</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Bowlan Solutions. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link href="/pages/privacy" className="hover:text-white transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/pages/terms" className="hover:text-white transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
