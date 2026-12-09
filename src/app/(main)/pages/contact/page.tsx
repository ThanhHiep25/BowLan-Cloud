import { Mail, Phone, MessageCircle, Send, MapPin, Clock, Globe } from "lucide-react";
import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bowlan.vn";

export const metadata: Metadata = {
    title: "Liên hệ BowlanCloud - Hỗ trợ 24/7",
    description: "Liên hệ BowlanCloud để được hỗ trợ. Chúng tôi cung cấp dịch vụ khách hàng 24/7 qua Telegram, WhatsApp, Zalo và Email.",
    keywords: "liên hệ bowlan, hỗ trợ khách hàng, bowlan cloud support",
    alternates: {
        canonical: `${siteUrl}/pages/contact`,
    },
    openGraph: {
        title: "Liên hệ BowlanCloud",
        description: "Hỗ trợ khách hàng 24/7 - Liên hệ BowlanCloud qua nhiều kênh",
        url: `${siteUrl}/pages/contact`,
        type: "website",
        images: [
            {
                url: `${siteUrl}/logo.png`,
                width: 1200,
                height: 630,
                alt: "BowlanCloud Contact",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Liên hệ BowlanCloud",
        description: "Hỗ trợ khách hàng 24/7",
        images: [`${siteUrl}/logo.png`],
    },
};

export default function ContactPage() {
    const contactChannels = [
        {
            id: "telegram",
            name: "Telegram",
            icon: Send,
            value: "@Bowlan",
            url: "https://t.me/Bowlan",
            description: "Nhắn tin trực tiếp qua Telegram",
            iconColor: "text-sky-400",
            hoverBorder: "hover:border-sky-500/40",
        },
        {
            id: "whatsapp",
            name: "WhatsApp",
            icon: Phone,
            value: "+84 937 349 707",
            url: "https://wa.me/84937349707",
            description: "Liên hệ qua WhatsApp",
            iconColor: "text-green-400",
            hoverBorder: "hover:border-green-500/40",
        },
        {
            id: "zalo",
            name: "Zalo",
            icon: MessageCircle,
            value: "0937 349 707",
            url: "https://zalo.me/0937349707",
            description: "Chat trực tiếp qua Zalo",
            iconColor: "text-cyan-400",
            hoverBorder: "hover:border-cyan-500/40",
        },
        {
            id: "email",
            name: "Email",
            icon: Mail,
            value: "support@bowlan.net",
            url: "mailto:support@bowlan.net",
            description: "Gửi email hỗ trợ kỹ thuật",
            iconColor: "text-[#f97316]",
            hoverBorder: "hover:border-[#f97316]/40",
        },
    ];

    const infos = [
        {
            id: "support",
            icon: Clock,
            title: "Hỗ trợ 24/7",
            description: "Đội ngũ kỹ thuật sẵn sàng hỗ trợ bạn mọi lúc.",
            iconColor: "text-[#f97316]",
        },
        {
            id: "global",
            icon: Globe,
            title: "Phục vụ toàn cầu",
            description: "Hỗ trợ khách hàng tại hơn 50 quốc gia.",
            iconColor: "text-[#0ea5e9]",
        },
        {
            id: "location",
            icon: MapPin,
            title: "Văn phòng Việt Nam",
            description: "Hỗ trợ nhanh chóng cho khách hàng trong nước.",
            iconColor: "text-green-400",
        },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 md:pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14 md:mb-16">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
                        Liên hệ <span className="text-gradient">BowlanCloud</span>
                    </h1>
                    <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
                        Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn 24/7 qua nhiều kênh liên lạc.
                    </p>
                </div>

                {/* Contact Channels Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {contactChannels.map((channel) => {
                        const IconComponent = channel.icon;
                        return (
                            <a
                                key={channel.id}
                                href={channel.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`group rounded-2xl p-6 bg-[#111111] border border-white/10 ${channel.hoverBorder} transition-all duration-300 hover:-translate-y-1`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                                        <IconComponent className={`w-6 h-6 ${channel.iconColor}`} aria-hidden="true" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1.5">
                                        {channel.name}
                                    </h3>
                                    <p className="text-sm text-slate-400 mb-3">
                                        {channel.description}
                                    </p>
                                    <p className={`text-sm font-semibold ${channel.iconColor}`}>
                                        {channel.value}
                                    </p>
                                </div>
                            </a>
                        );
                    })}
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {infos.map((info) => {
                        const IconComponent = info.icon;
                        return (
                            <div
                                key={info.id}
                                className="rounded-2xl p-7 text-center bg-[#111111] border border-white/10"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                                    <IconComponent className={`w-6 h-6 ${info.iconColor}`} aria-hidden="true" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">
                                    {info.title}
                                </h3>
                                <p className="text-sm text-slate-400">
                                    {info.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Structured Data for Local Business */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            name: "BowlanCloud",
                            image: `${siteUrl}/logo.png`,
                            description: "Cloud infrastructure and server hosting provider",
                            telephone: "+84937349707",
                            email: "support@bowlan.net",
                            url: siteUrl,
                            contactPoint: {
                                "@type": "ContactPoint",
                                contactType: "Customer Support",
                                telephone: "+84937349707",
                                email: "support@bowlan.net",
                                areaServed: "VN",
                                availableLanguage: ["vi", "en"],
                                hoursAvailable: "Mo-Su 00:00-23:59",
                            },
                            sameAs: [
                                "https://t.me/Bowlan",
                                "https://zalo.me/0937349707",
                                "https://www.facebook.com/bowlan",
                            ],
                            address: {
                                "@type": "PostalAddress",
                                addressCountry: "VN",
                                addressLocality: "Ho Chi Minh City",
                                addressRegion: "HCM",
                            },
                        }),
                    }}
                />
            </div>
        </div>
    );
}
