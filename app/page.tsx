'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet';
import { Address, Identity, Name, Badge, Avatar } from '@coinbase/onchainkit/identity';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Cpu, Globe, Hash, Zap, ChevronRight, Terminal as TerminalIcon, ShieldCheck, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [blockHeight, setBlockHeight] = useState(18452109);
  const [gasPrice, setGasPrice] = useState(0.015);
  const [tps, setTps] = useState(12.4);

  useEffect(() => {
    const init = async () => {
      try {
        await sdk.actions.ready();
        setIsReady(true);
      } catch (e) {
        console.error('Farcaster SDK init failed', e);
        setIsReady(true); // Fallback for browser testing
      }
    };
    init();

    const interval = setInterval(() => {
      setBlockHeight(prev => prev + 1);
      setGap(prev => Math.max(1, prev + (Math.random() - 0.5) * 5));
      setTps(prev => Math.max(1, prev + (Math.random() - 0.5) * 2));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const [gap, setGap] = useState(14.2);

  if (!isReady) return null;

  return (
    <main className="h-screen w-full flex flex-col bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Top Navigation */}
      <nav className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-indigo-500 rounded-sm flex items-center justify-center font-bold text-lg text-white">B</div>
          <span className="font-mono tracking-wider text-sm opacity-80 underline underline-offset-4 decoration-indigo-500">NODE_CONTROL_v4.0.2</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-[11px] font-mono">
          <HeaderStat label="Network" value="LIVE_BASE" color="text-emerald-400" />
          <HeaderStat label="Peers" value="1,402 Active" />
          <HeaderStat label="Uptime" value="99.982%" />
        </div>

        <div className="flex items-center gap-4">
          <Wallet>
            <ConnectWallet className="bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-all h-9 px-4 rounded-none text-[11px] font-mono uppercase tracking-widest text-slate-300 hover:border-indigo-500/50">
              <Avatar className="h-4 w-4 mr-2" />
              <Name />
            </ConnectWallet>
            <WalletDropdown>
              <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                <Avatar />
                <Name />
                <Address />
                <Badge />
              </Identity>
              <WalletDropdownDisconnect />
            </WalletDropdown>
          </Wallet>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 grid grid-cols-12 gap-px bg-slate-800 overflow-hidden">
        {/* Sidebar */}
        <aside className="col-span-3 bg-slate-950 flex flex-col p-6 overflow-y-auto">
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Active Infrastructure</h2>
          
          <div className="space-y-3">
            <InfrastructureCard
              id="BASE-NODE-01"
              tx="0x4A...21E8"
              status="emerald"
              sync="100%"
              active
            />
            <InfrastructureCard
              id="BASE-MIX-01"
              tx="0x8C...99B1"
              status="amber"
              sync="98.4%"
            />
            <InfrastructureCard
              id="ETH-NODE-02"
              tx="0x1B...FF02"
              status="slate"
              sync="OFFLINE"
              disabled
            />
          </div>

          <div className="mt-auto">
            <button className="w-full py-3 border border-slate-800 text-[10px] font-mono uppercase tracking-widest hover:bg-slate-900 transition-all hover:border-indigo-500/30">
              + Add New Chain
            </button>
          </div>
        </aside>

        {/* Central Monitoring Panel */}
        <section className="col-span-9 bg-slate-950 p-8 flex flex-col gap-8 technical-grid">
          <div className="grid grid-cols-3 gap-6">
            <MetricCard label="Current Block" value={blockHeight.toLocaleString()} />
            <MetricCard label="Avg. Latency" value={`${gap.toFixed(1)}ms`} color="text-indigo-400" />
            <MetricCard label="Data Ingress" value="2.4gb/s" />
          </div>

          <div className="flex-1 flex gap-6 min-h-0">
            {/* Graph Visual */}
            <div className="flex-[2] border border-slate-800 bg-slate-900/10 p-6 flex flex-col min-h-0">
              <div className="flex justify-between items-center mb-6 shrink-0">
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-80">Chain Propagation Density</h3>
                <span className="text-[10px] font-mono text-indigo-500 px-2 py-0.5 border border-indigo-500/30 rounded">LIVE_FEED</span>
              </div>
              <div className="flex-1 flex items-end gap-1 pb-4 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.random() * 100}%` }}
                    className={cn(
                      "flex-1 bg-slate-800",
                      i > 12 && "bg-indigo-500/20",
                      i > 15 && "bg-indigo-500/60",
                      i === 19 && "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                    )}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 shrink-0">
                <span>T-60s</span>
                <span>T-30s</span>
                <span>NOW</span>
              </div>
            </div>

            {/* Utility Panels */}
            <div className="flex-1 flex flex-col gap-6">
              <div className="border border-slate-800 p-4 bg-slate-900/20">
                 <h4 className="text-[10px] font-bold uppercase text-slate-500 mb-4 tracking-wider">Resource Allocation</h4>
                 <div className="space-y-4">
                   <ResourceBar label="CPU" value={42} />
                   <ResourceBar label="RAM" value={68} />
                   <ResourceBar label="SSD" value={12} />
                 </div>
              </div>

              <div className="border border-slate-800 p-4 flex flex-col justify-between h-[160px] bg-slate-900/30">
                <h4 className="text-[10px] font-bold uppercase text-slate-500">Security Hash</h4>
                <div className="font-mono text-[11px] leading-tight text-indigo-300 break-all opacity-70">
                  88f3-a12b-99ce-4451-d32e-001a-cf2b-77e1-889a-021c
                </div>
                <div className="flex justify-end pt-4">
                  <div className="w-8 h-8 grid grid-cols-2 gap-0.5 opacity-40">
                    <div className="bg-indigo-500"></div>
                    <div className="bg-slate-700"></div>
                    <div className="bg-slate-700"></div>
                    <div className="bg-indigo-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="h-10 border-t border-slate-800 bg-slate-900 flex items-center px-8 justify-between text-[10px] font-mono text-slate-500 shrink-0">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            RPC_ENDPOINT: OK
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            WSS_SOCKET: STABLE
          </span>
        </div>
        <div>NODE_INSTANCE: 104.22.41.98 // PORT: 8545</div>
      </footer>
    </main>
  );
}

function HeaderStat({ label, value, color = "" }: { label: string, value: string, color?: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-slate-500 uppercase">{label}</span>
      <span className={color}>{value}</span>
    </div>
  );
}

function InfrastructureCard({ id, tx, status, sync, active = false, disabled = false }: any) {
  const statusColors: any = {
    emerald: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]',
    amber: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]',
    slate: 'bg-slate-500',
  };

  return (
    <div className={cn(
      "p-4 border-l-2 transition-all cursor-pointer",
      active ? "border-indigo-500 bg-slate-900/80" : "border-slate-800 bg-slate-900/20 hover:bg-slate-900/40",
      disabled && "opacity-50 grayscale cursor-not-allowed"
    )}>
      <div className="flex justify-between items-start mb-1">
        <span className={cn("font-bold text-xs uppercase", active ? "text-slate-100" : "text-slate-400")}>{id}</span>
        <span className={cn("w-2 h-2 rounded-full", statusColors[status])} />
      </div>
      <p className="text-[10px] text-slate-500 font-mono">{tx}</p>
      <div className="mt-3 text-[10px] flex justify-between font-mono">
        <span className="text-slate-600 uppercase">Sync</span>
        <span className="text-indigo-400">{sync}</span>
      </div>
    </div>
  );
}

function MetricCard({ label, value, color = "text-slate-100" }: { label: string, value: string, color?: string }) {
  return (
    <div className="border border-slate-800 p-5 bg-slate-900/30 relative overflow-hidden group">
      <div className="text-slate-500 text-[10px] font-bold uppercase mb-2 tracking-tighter">{label}</div>
      <div className={cn("text-3xl font-light font-mono tracking-tighter relative z-10", color)}>{value}</div>
      <div className="absolute bottom-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-all">
         <div className="w-12 h-12 border-4 border-indigo-500 rounded-full"></div>
      </div>
    </div>
  );
}

function ResourceBar({ label, value }: { label: string, value: number }) {
  return (
    <div>
      <div className="flex justify-between text-[10px] mb-1 font-mono uppercase tracking-widest">
        <span className="text-slate-500">{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1 w-full bg-slate-800">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="h-full bg-indigo-500" 
        />
      </div>
    </div>
  );
}
