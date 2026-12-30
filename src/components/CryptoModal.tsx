import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Copy, Check, QrCode, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CryptoModalProps {
  coin: 'btc' | 'eth' | 'usdt' | null;
  onClose: () => void;
}

const coinDetails = {
  btc: {
    name: 'Bitcoin',
    symbol: 'BTC',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50 text-amber-600 border-amber-200',
    network: 'Bitcoin Mainnet (SegWit)',
    iconText: '₿'
  },
  eth: {
    name: 'Ethereum',
    symbol: 'ETH',
    color: 'from-blue-600 to-indigo-700',
    bgColor: 'bg-blue-50 text-blue-600 border-blue-200',
    network: 'Ethereum Mainnet (ERC-20)',
    iconText: 'Ξ'
  },
  usdt: {
    name: 'Tether USD',
    symbol: 'USDT',
    color: 'from-emerald-500 to-teal-700',
    bgColor: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    network: 'Ethereum (ERC-20) / Tron (TRC-20)',
    iconText: '₮'
  }
};

export const CryptoModal: React.FC<CryptoModalProps> = ({ coin, onClose }) => {
  const { t } = useTranslation();
  const { siteSettings } = useApp();
  const [copied, setCopied] = useState(false);

  if (!coin) return null;

  const info = coinDetails[coin];
  const address = siteSettings.cryptoWallets[coin] || '0x...WalletAddress';

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Generate SVG QR Code pattern dynamically based on coin and address
  const qrSvgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(address)}&color=059669`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 relative">
        
        {/* Header Header Gradient */}
        <div className={`p-6 bg-gradient-to-r ${info.color} text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-extrabold shadow-inner">
              {info.iconText}
            </div>
            <div>
              <h3 className="text-xl font-extrabold leading-tight">
                {info.name} ({info.symbol})
              </h3>
              <p className="text-xs text-white/80 font-medium mt-0.5 flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                {info.network}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-center">
          <p className="text-sm text-slate-600 leading-relaxed">
            {t('donations.cryptoModalDesc')}
          </p>

          {/* QR Code Container */}
          <div className="flex justify-center">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl shadow-inner inline-block relative group">
              <img
                src={qrSvgUrl}
                alt={`${info.name} QR Code`}
                className="w-44 h-44 object-contain rounded-lg"
              />
              <div className="mt-2 text-xs font-semibold text-slate-500 flex items-center justify-center space-x-1">
                <QrCode className="w-3.5 h-3.5 text-brand-600" />
                <span>QR Code da Carteira</span>
              </div>
            </div>
          </div>

          {/* Public Wallet Address Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block text-left">
              Endereço Público da Carteira:
            </label>
            <div className="flex items-center space-x-2 bg-slate-100 border border-slate-200 rounded-xl p-3">
              <span className="font-mono text-xs text-slate-800 break-all select-all font-semibold text-left flex-1">
                {address}
              </span>
              <button
                onClick={handleCopy}
                className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1 shrink-0 transition-all ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t('donations.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t('donations.copy')}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Security Note */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-left">
            <p className="text-xs text-amber-800">
              💡 <strong>Atenção:</strong> Certifique-se de enviar apenas <strong>{info.symbol}</strong> via rede <strong>{info.network}</strong> para este endereço.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
