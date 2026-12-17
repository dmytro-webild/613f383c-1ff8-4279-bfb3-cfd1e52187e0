import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_SCANNER_LOGS } from '@/data/mockData';
import { QrCode, CheckCircle2, AlertCircle, XCircle, Camera, RefreshCw } from 'lucide-react';

export default function StaffScannerPage() {
  const [logs, setLogs] = useState(MOCK_SCANNER_LOGS);
  const [lastResult, setLastResult] = useState<{ status: 'VALID' | 'ALREADY_SCANNED' | 'INVALID'; holder: string; tier: string } | null>({
    status: 'VALID',
    holder: 'Alex Rivera',
    tier: 'VIP Fast Pass',
  });
  const [manualTicketInput, setManualTicketInput] = useState('');

  const triggerMockScan = (type: 'VALID' | 'ALREADY_SCANNED' | 'INVALID') => {
    const time = new Date().toLocaleTimeString();
    const newLog = {
      id: `scan-${Date.now()}`,
      ticketId: type === 'VALID' ? 'TCK-NEON-88392-A' : type === 'ALREADY_SCANNED' ? 'TCK-NEON-99999-X' : 'TCK-BAD-0000',
      result: type,
      holder: type === 'VALID' ? 'Alex Rivera' : type === 'ALREADY_SCANNED' ? 'Sarah Jenkins' : 'None',
      tier: type === 'VALID' ? 'VIP Fast Pass' : type === 'ALREADY_SCANNED' ? 'General Admission' : 'N/A',
      gate: 'Gate A - FastTrack',
      time,
    };
    setLogs([newLog, ...logs]);
    setLastResult({ status: type, holder: newLog.holder, tier: newLog.tier });
  };

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Staff Gate Scanner Console' }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-[10px] uppercase font-bold border border-accent/40">
              Live Gate Terminal • Gate A (FastTrack)
            </span>
            <span className="text-xs text-muted-foreground font-mono">Scanner Staff #882</span>
          </div>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Event Staff QR Gate Scanner
          </h1>
        </div>
      </div>

      <PageViewState>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Viewfinder Camera */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-6">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <span className="text-xs font-mono font-bold flex items-center gap-1.5 text-accent">
                  <Camera className="w-4 h-4" /> Optical Scanner Active (60 FPS)
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
              </div>

              {/* Viewfinder Target */}
              <div className="relative h-72 bg-black rounded-2xl border-2 border-accent/50 overflow-hidden flex flex-col items-center justify-center p-4 group">
                <div className="absolute inset-x-0 h-0.5 bg-accent shadow-[0_0_20px_#d9ff5c] animate-[bounce_1.5s_infinite]" />

                <div className="w-48 h-48 border-2 border-dashed border-accent/70 rounded-2xl flex flex-col items-center justify-center space-y-2">
                  <QrCode className="w-16 h-16 text-accent/80" />
                  <span className="text-[10px] font-mono text-accent">ALIGN TICKET QR INSIDE FRAME</span>
                </div>
              </div>

              {/* Simulation Scanner Trigger Controls */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                  Simulate QR Scanner Input (Staff Demo):
                </span>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    onClick={() => triggerMockScan('VALID')}
                    className="p-3 rounded-xl bg-accent text-accent-foreground font-bold hover:opacity-90 inline-flex flex-col items-center gap-1 shadow-md"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Scan Valid Ticket</span>
                  </button>

                  <button
                    onClick={() => triggerMockScan('ALREADY_SCANNED')}
                    className="p-3 rounded-xl bg-muted border border-border text-foreground font-semibold hover:bg-muted/80 inline-flex flex-col items-center gap-1"
                  >
                    <RefreshCw className="w-5 h-5 text-amber-400" />
                    <span>Already Used</span>
                  </button>

                  <button
                    onClick={() => triggerMockScan('INVALID')}
                    className="p-3 rounded-xl bg-destructive/20 border border-destructive/40 text-destructive font-bold hover:bg-destructive/30 inline-flex flex-col items-center gap-1"
                  >
                    <XCircle className="w-5 h-5" />
                    <span>Scan Fraud Code</span>
                  </button>
                </div>
              </div>

              {/* Manual Entry Fallback */}
              <div className="pt-2 border-t border-border/60">
                <label className="block text-muted-foreground font-mono text-[10px] uppercase mb-1">
                  Manual Gate Entry Override (Barcode / Order ID)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualTicketInput}
                    onChange={(e) => setManualTicketInput(e.target.value)}
                    placeholder="Enter Order ID or Ticket Pass Code..."
                    className="flex-1 bg-muted/60 border border-border/80 rounded-xl px-4 py-2 text-xs font-mono focus:outline-none focus:border-accent"
                  />
                  <button
                    onClick={() => {
                      if (manualTicketInput) triggerMockScan('VALID');
                    }}
                    className="btn-secondary btn-sm"
                  >
                    Validate Code
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Status Result & Logs */}
          <div className="lg:col-span-5 space-y-6">
            {/* Real-time Result Banner */}
            {lastResult && (
              <div
                className={`p-6 rounded-[var(--radius-card)] border shadow-xl text-center space-y-3 ${
                  lastResult.status === 'VALID'
                    ? 'bg-accent/10 border-accent text-foreground'
                    : lastResult.status === 'ALREADY_SCANNED'
                    ? 'bg-amber-500/10 border-amber-500/40 text-foreground'
                    : 'bg-destructive/10 border-destructive/40 text-foreground'
                }`}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto bg-card border border-border">
                  {lastResult.status === 'VALID' && <CheckCircle2 className="w-6 h-6 text-accent" />}
                  {lastResult.status === 'ALREADY_SCANNED' && <AlertCircle className="w-6 h-6 text-amber-400" />}
                  {lastResult.status === 'INVALID' && <XCircle className="w-6 h-6 text-destructive" />}
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider block">
                    GATE SCAN RESULT
                  </span>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)]">
                    {lastResult.status === 'VALID'
                      ? 'ACCESS GRANTED'
                      : lastResult.status === 'ALREADY_SCANNED'
                      ? 'TICKET ALREADY SCANNED'
                      : 'INVALID / FRAUD TICKET'}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Holder: <strong className="text-foreground">{lastResult.holder}</strong> • Tier: {lastResult.tier}
                  </p>
                </div>
              </div>
            )}

            {/* Audit Logs */}
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h3 className="text-xs font-mono uppercase text-muted-foreground tracking-wider flex items-center justify-between">
                <span>Gate Audit Stream</span>
                <span>{logs.length} Total Logs</span>
              </h3>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {logs.map((log) => (
                  <div key={log.id} className="p-3 rounded-xl bg-muted/40 border border-border/50 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-mono font-semibold block">{log.ticketId}</span>
                      <span className="text-[10px] text-muted-foreground">{log.holder} • {log.time}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                      log.result === 'VALID'
                        ? 'bg-accent/20 text-accent'
                        : log.result === 'ALREADY_SCANNED'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-destructive/20 text-destructive'
                    }`}>
                      {log.result}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
