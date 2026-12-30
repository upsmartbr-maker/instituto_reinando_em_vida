import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, CreditCard, ShieldCheck, Check, Sparkles, DollarSign, Wallet } from 'lucide-react';
import { CryptoModal } from '../components/CryptoModal';
import { useApp } from '../context/AppContext';

export const Donations: React.FC = () => {
  const { t } = useTranslation();
  const { siteSettings } = useApp();

  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [selectedCrypto, setSelectedCrypto] = useState<'btc' | 'eth' | 'usdt' | null>(null);

  const [cardForm, setCardForm] = useState({
    number: '',
    name: '',
    exp: '',
    cvv: ''
  });

  const [donatedSuccess, setDonatedSuccess] = useState(false);

  const predefinedAmounts = [25, 50, 100, 250, 500];

  const handleCardDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDonatedSuccess(true);
    setTimeout(() => setDonatedSuccess(false), 5000);
  };

  const currentDonationValue = customAmount ? parseFloat(customAmount) : selectedAmount;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200 inline-flex items-center space-x-1">
          <Heart className="w-3.5 h-3.5 fill-current mr-1" />
          <span>Transforme Vidas</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {t('donations.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          {t('donations.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Stripe & PayPal Payment Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl space-y-8">
          
          {/* Frequency Toggle */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Frequência da Doação:
            </label>
            <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl">
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`py-3 rounded-xl text-sm font-extrabold transition-all ${
                  frequency === 'monthly'
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t('donations.frequencyMonthly')}
              </button>
              <button
                type="button"
                onClick={() => setFrequency('one-time')}
                className={`py-3 rounded-xl text-sm font-extrabold transition-all ${
                  frequency === 'one-time'
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t('donations.frequencyOneTime')}
              </button>
            </div>
          </div>

          {/* Amount Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              {t('donations.chooseAmount')}
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {predefinedAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`py-3.5 rounded-2xl border text-base font-extrabold transition-all ${
                    selectedAmount === amt && !customAmount
                      ? 'border-brand-600 bg-brand-50 text-brand-700 ring-2 ring-brand-500/30'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  R$ {amt}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <input
                type="number"
                placeholder={t('donations.customAmount')}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Forma de Pagamento:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border flex items-center space-x-3 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-brand-600 bg-brand-50/50 text-brand-800 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <CreditCard className="w-5 h-5 text-brand-600" />
                <span className="text-sm">Cartão (Stripe)</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`p-4 rounded-2xl border flex items-center space-x-3 transition-all ${
                  paymentMethod === 'paypal'
                    ? 'border-ocean-600 bg-ocean-50/50 text-ocean-800 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Wallet className="w-5 h-5 text-ocean-600" />
                <span className="text-sm">PayPal</span>
              </button>
            </div>
          </div>

          {/* Checkout UI Form */}
          {paymentMethod === 'card' ? (
            <form onSubmit={handleCardDonationSubmit} className="space-y-4 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-semibold">Número do Cartão</label>
                <input
                  type="text"
                  required
                  placeholder="4532 •••• •••• 8892"
                  value={cardForm.number}
                  onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600 font-semibold">Validade</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/AA"
                    value={cardForm.exp}
                    onChange={(e) => setCardForm({ ...cardForm, exp: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-600 font-semibold">CVC / CVV</label>
                  <input
                    type="text"
                    required
                    placeholder="123"
                    value={cardForm.cvv}
                    onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-sm outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-base shadow-lg shadow-brand-600/30 transition-transform active:scale-98 mt-2"
              >
                {t('donations.donateAction')} R$ {currentDonationValue || 50}
              </button>
            </form>
          ) : (
            <div className="p-8 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-4">
              <p className="text-sm text-slate-600">
                Você será redirecionado para a página segura do <strong>PayPal</strong> para autorizar o pagamento de <strong>R$ {currentDonationValue || 50}</strong>.
              </p>
              <button
                onClick={() => setDonatedSuccess(true)}
                className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold text-base shadow-md"
              >
                Pagar com PayPal
              </button>
            </div>
          )}

          {donatedSuccess && (
            <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 text-sm font-bold flex items-center space-x-2 animate-in fade-in">
              <Check className="w-5 h-5" />
              <span>Doação processada com sucesso! Muito obrigado pelo apoio generoso.</span>
            </div>
          )}

          <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-brand-600" />
            <span>Processamento 100% Criptografado e Seguro via Stripe & PayPal</span>
          </div>

        </div>

        {/* Right Column: Cryptocurrency Section */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">Doações via Crypto</h3>
                <p className="text-xs text-slate-400">Bitcoin, Ethereum & Tether</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Aceitamos contribuições diretas na blockchain sem intermediários. Clique em um dos ativos abaixo para ver o endereço da carteira e o QR Code.
            </p>

            <div className="space-y-3 pt-2">
              
              {/* Bitcoin Button */}
              <button
                onClick={() => setSelectedCrypto('btc')}
                className="w-full p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 font-black text-xl flex items-center justify-center">
                    ₿
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold block text-white group-hover:text-amber-400 transition-colors">
                      Bitcoin (BTC)
                    </span>
                    <span className="text-xs text-slate-400">Rede SegWit</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-400 group-hover:text-white">Ver Endereço →</span>
              </button>

              {/* Ethereum Button */}
              <button
                onClick={() => setSelectedCrypto('eth')}
                className="w-full p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-black text-xl flex items-center justify-center">
                    Ξ
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold block text-white group-hover:text-blue-400 transition-colors">
                      Ethereum (ETH)
                    </span>
                    <span className="text-xs text-slate-400">ERC-20</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-400 group-hover:text-white">Ver Endereço →</span>
              </button>

              {/* USDT Button */}
              <button
                onClick={() => setSelectedCrypto('usdt')}
                className="w-full p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-black text-xl flex items-center justify-center">
                    ₮
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold block text-white group-hover:text-emerald-400 transition-colors">
                      Tether (USDT)
                    </span>
                    <span className="text-xs text-slate-400">ERC-20 / TRC-20</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-400 group-hover:text-white">Ver Endereço →</span>
              </button>

            </div>
          </div>

        </div>

      </div>

      {/* Crypto Wallet Modal Dialog */}
      <CryptoModal
        coin={selectedCrypto}
        onClose={() => setSelectedCrypto(null)}
      />

    </div>
  );
};
