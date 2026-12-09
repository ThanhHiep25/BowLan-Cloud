import React from 'react';
import Link from 'next/link';
import { Check, Server, Shield, Globe, Box } from 'lucide-react';
import { ProductPlan } from '../../../types';

interface ServiceCardProps {
  plan: ProductPlan;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ plan }) => {
  const getIcon = () => {
    switch (plan.type) {
      case 'Cloud Server': return <Server className="h-7 w-7 text-[#0ea5e9]" />;
      case 'Proxy Server': return <Globe className="h-7 w-7 text-green-400" />;
      case 'Anti-DDoS': return <Shield className="h-7 w-7 text-red-500" />;
      case 'Máy chủ vật lý': return <Box className="h-7 w-7 text-orange-300" />;
      default: return <Server className="h-7 w-7 text-white" />;
    }
  };

  const [amount, period] = plan.price.split('/');

  return (
    <div
      className={`relative flex flex-col rounded-2xl p-6 md:p-8 border group h-full transition-all duration-300 hover:-translate-y-1 ${
        plan.popular
          ? 'bg-[#121212] border-[#f97316] shadow-xl shadow-[#f97316]/10'
          : 'bg-[#111111] border-white/10 hover:border-white/25'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#f97316] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg whitespace-nowrap">
          Bán chạy nhất
        </div>
      )}

      <div className="flex flex-col h-full">
        <div className="mb-5 bg-[#0a0a0a] w-13 h-13 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-[#f97316]/40 transition-colors">
          {getIcon()}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#f97316] transition-colors">
          {plan.name}
        </h3>

        <div className="mb-6 flex items-baseline">
          <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{amount}</span>
          {period && <span className="text-slate-400 text-sm font-medium ml-1">/{period}</span>}
        </div>

        <div className="space-y-3 mb-7 grow">
          {plan.cpu !== 'N/A' && (
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400 text-sm">CPU</span>
              <span className="text-white font-semibold text-sm">{plan.cpu}</span>
            </div>
          )}
          {plan.ram !== 'N/A' && (
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400 text-sm">RAM</span>
              <span className="text-white font-semibold text-sm">{plan.ram}</span>
            </div>
          )}
          {plan.disk !== 'N/A' && (
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400 text-sm">Lưu trữ</span>
              <span className="text-white font-semibold text-sm">{plan.disk}</span>
            </div>
          )}
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-slate-400 text-sm">Băng thông</span>
            <span className="text-white font-semibold text-sm">{plan.bandwidth}</span>
          </div>
        </div>

        <ul className="space-y-2.5 mb-8">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start">
              <Check className="h-4 w-4 text-[#f97316] mr-2.5 mt-0.5 shrink-0" />
              <span className="text-slate-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href={`/pages/products/${plan.id}`}
          aria-label={`Cấu hình và đăng ký ${plan.name}`}
          className={`mt-auto block w-full py-3 rounded-lg font-bold text-sm text-center transition-colors ${
            plan.popular
              ? 'bg-[#f97316] hover:bg-[#ea580c] text-white shadow-lg shadow-[#f97316]/20'
              : 'bg-white/5 hover:bg-[#f97316] hover:text-white text-slate-200 border border-white/10 hover:border-[#f97316]'
          }`}
        >
          Cấu hình & đăng ký
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
