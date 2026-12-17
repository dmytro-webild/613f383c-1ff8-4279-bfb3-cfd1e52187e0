import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const faqs = [
    {
      category: 'Guest Purchasing',
      q: 'Do I need to create an account to purchase tickets?',
      a: 'No. SoyedTicketing features instant guest checkout. Simply provide your email address, select your pass tier, and complete payment in under 30 seconds. Your digital ticket pass is generated immediately.',
    },
    {
      category: 'Guest Purchasing',
      q: 'How do I receive my ticket pass after payment?',
      a: 'Once your payment is approved, your digital ticket with anti-fraud dynamic QR code is rendered directly on screen. A copy is also dispatched instantly to your email inbox along with Apple/Google Wallet pass downloads.',
    },
    {
      category: 'Refunds & Returns',
      q: 'What is the refund policy for previous or upcoming events?',
      a: 'Tickets cancelled more than 48 hours prior to official show time are eligible for a 100% automated refund via our Refund & Return Ticket portal (/refund). Funds are returned to your original payment method.',
    },
    {
      category: 'Refunds & Returns',
      q: 'How do I track my submitted refund claim?',
      a: 'Visit the Refund Tracking portal (/refund-tracking) and input your Claim Reference ID or Order Reference to view the live step-by-step review timeline.',
    },
    {
      category: 'Gate Security',
      q: 'Can someone else use a screenshot of my ticket QR code?',
      a: 'No. SoyedTicketing utilizes dynamic time-synchronized QR encryption tokens that rotate automatically. Screenshots will be rejected by gate staff scanners to prevent fraud and scalping.',
    },
    {
      category: 'Organizers',
      q: 'How can external event organizers list shows on SoyedTicketing?',
      a: 'Organizers can request access through the Event Organizer Dashboard (/organizer) to set ticket tiers, manage payouts, and access real-time gate scanner logs.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) => activeCategory === 'All' || f.category === activeCategory
  );

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-4xl">
      <Breadcrumb items={[{ label: 'Help & FAQ' }]} />

      <div className="space-y-4 border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Platform Knowledgebase
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Frequently Asked Questions
        </h1>
        <p className="text-[length:var(--text-body)] text-muted-foreground">
          Everything you need to know about guest checkout, digital QR tickets, automated refunds, and organizer tools.
        </p>

        <div className="flex gap-2 overflow-x-auto pt-2 scrollbar-none">
          {['All', 'Guest Purchasing', 'Refunds & Returns', 'Gate Security', 'Organizers'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat ? 'bg-accent text-accent-foreground font-bold' : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <PageViewState>
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-[var(--radius-card)] bg-card border border-border overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-semibold text-sm flex items-center justify-between gap-4 hover:text-accent transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                    <span>{faq.q}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180 text-accent' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-muted-foreground border-t border-border/40 leading-relaxed bg-muted/20">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </PageViewState>
    </div>
  );
}
