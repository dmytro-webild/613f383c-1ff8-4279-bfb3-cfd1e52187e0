import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useSiteForm } from '@/components/kit/submitForm';

export default function ContactPage() {
  const form = useSiteForm();
  const [subject, setSubject] = useState('Ticketing Inquiry');

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Contact Support' }]} />

      <div className="space-y-4 max-w-3xl border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          24/7 Global Desk
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Contact SoyedTicketing Support
        </h1>
        <p className="text-[length:var(--text-body)] text-muted-foreground">
          Have a question about your guest checkout order, organizer onboarding, or gate scanner logistics? Our team responds within 2 hours.
        </p>
      </div>

      <PageViewState>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={form.onSubmit} className="p-6 sm:p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6">
              {form.honeypot}

              <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
                Send Support Dispatch
              </h2>

              {form.sent ? (
                <div className="p-6 rounded-xl bg-accent/20 border border-accent text-accent text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 mx-auto" />
                  <h3 className="font-bold text-lg">Message Delivered!</h3>
                  <p className="text-xs text-muted-foreground">
                    Your inquiry has been assigned to a ticketing specialist. Check your email inbox shortly.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Alex Rivera"
                        className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder=""
                        className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                      Inquiry Category
                    </label>
                    <select
                      name="category"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent text-foreground"
                    >
                      <option value="Ticketing Inquiry">Order & Guest Checkout Support</option>
                      <option value="Organizer Partnership">Event Organizer Onboarding</option>
                      <option value="Refund Request">Refund & Return Ticket Inquiry</option>
                      <option value="Technical Gate Scanner">Gate Scanner & API Technical Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                      Message Details *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Describe your request or order ID..."
                      className="w-full bg-muted/60 border border-border/80 rounded-xl p-3 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary w-full justify-center text-sm font-semibold py-3 flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {form.sending ? 'Transmitting Message...' : 'Submit Support Message'}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-6">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
                Global Operations Desk
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase block">Official Email</span>
                    <a href="mailto:support@soyedticketing.com" className="font-semibold text-foreground hover:text-accent">
                      support@soyedticketing.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase block">Desk Hours</span>
                    <span className="font-semibold text-foreground">24/7 Gate Scanner & Live Event Hotline</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase block">Headquarters</span>
                    <span className="font-semibold text-foreground">Cyberia Tower, 5th Ave, New York, NY 10001</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/60 border border-border/60 space-y-1 text-xs">
                <p className="font-semibold text-foreground">Event Day Emergency Hotline?</p>
                <p className="text-muted-foreground">
                  Organizers with live gate scanners can access instant staff radio support directly in the Staff Scanner app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
