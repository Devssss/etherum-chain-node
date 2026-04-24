'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet';
import { Address, Identity, Name, Badge, Avatar } from '@coinbase/onchainkit/identity';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Cpu, Globe, Hash, Zap, ChevronRight, Terminal as TerminalIcon, ShieldCheck } from 'lucide-react';

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [blockHeight, setBlockHeight] = useState(12450892);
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
      setGasPrice(prev => Math.max(0.001, prev + (Math.random() - 0.5) * 0.002));
      setTps(prev => Math.max(1, prev + (Math.random() - 0.5) * 2));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (!isReady) return null;

  return (
    <main className="min-h-screen technical-grid flex flex-col font-mono text-white/90 selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg">B</div>
          <div>
            <h1 className="font-bold text-sm tracking-tight leading-none">BASEFLOW_CORE</h1>
            <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Node v2.4.1 // Mainnet-Synced
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Wallet>
            <ConnectWallet className="bg-white/5 border border-white/10 hover:bg-white/10 transition-colors h-9 px-4 rounded text-xs font-mono">
              <Avatar className="h-5 w-5 mr-2" />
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
      </header>

      {/* Main Stats Rail */}
      <section className="grid grid-cols-1 md:grid-cols-4 border-b border-white/10">
        <StatBox icon={<Hash className="w-4 h-4 text-blue-400" />} label="Block Height" value={blockHeight.toLocaleString()} />
        <StatBox icon={<Zap className="w-4 h-4 text-amber-400" />} label="TPS (Actual)" value={`${tps.toFixed(1)}`} />
        <StatBox icon={<Activity className="w-4 h-4 text-emerald-400" />} label="Gas Price (Gwei)" value={`${gasPrice.toFixed(4)}`} />
        <StatBox icon={<Globe className="w-4 h-4 text-purple-400" />} label="Uptime" value="99.998%" />
      </section>

      {/* Primary Dashboard Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3">
        {/* Left: Stream View */}
        <div className="lg:col-span-2 border-r border-white/10 p-6 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
              <TerminalIcon className="w-3 h-3" />
              Live Stream Input
            </h2>
            <div className="flex items-center gap-4 text-[10px] opacity-40">
              <span>FILTERS: ALL_TXN</span>
              <span>AUTO_SCROLL: ON</span>
            </div>
          </div>

          <div className="space-y-1">
            <AnimatePresence mode="popLayout">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={blockHeight - i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="technical-row group"
                >
                  <span className="text-blue-500/60">#{blockHeight - i}</span>
                  <span className="truncate opacity-80">Sequencer_Batch_Commit :: 0x{Math.random().toString(16).slice(2, 40)}...</span>
                  <span className="text-right text-[11px] opacity-40">{(Math.random() * 0.1).toFixed(4)} ETH</span>
                  <span className="text-right flex justify-end">
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Node Info & Controls */}
        <div className="bg-white/[0.02] p-6 space-y-8">
          <div>
            <h3 className="label-mono mb-4">Network Health</h3>
            <div className="space-y-4">
              <HealthGauge label="Sequencer Connectivity" status="OPTIMAL" progress={98} />
              <HealthGauge label="Peer Count" status="64 PEERS" progress={100} />
              <HealthGauge label="Memory Usage" status="4.2GB / 16GB" progress={26} />
            </div>
          </div>

          <div className="p-4 border border-blue-500/20 bg-blue-500/5 rounded">
            <div className="flex items-center gap-2 mb-2 text-blue-400">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Node Security Check</span>
            </div>
            <p className="text-[10px] leading-relaxed opacity-60">
              Your ephemeral node connection is secured via Base RPC-Gate. All signatures are processed client-side.
            </p>
          </div>

          <div>
            <h3 className="label-mono mb-4 text-amber-500/80">Danger Zone</h3>
            <button className="w-full py-3 border border-red-500/20 hover:bg-red-500/10 text-red-400 text-xs transition-all flex items-center justify-center gap-2">
              <Cpu className="w-3 h-3" />
              FORCE_REBOOT_SEQUENCER
            </button>
          </div>
        </div>
      </div>

      {/* Footer Rail */}
      <footer className="border-t border-white/10 px-6 py-3 flex items-center justify-between text-[10px] opacity-30">
        <div className="flex items-center gap-6">
          <span>LATENCY: 42MS</span>
          <span>REGION: AWS-US-EAST-1</span>
          <span>MODE: READ_ONLY</span>
        </div>
        <div>(C) 2026 BASEFLOW_OS :: VER_0.9.2_BETA</div>
      </footer>
    </main>
  );
}

function StatBox({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-6 border-r border-white/10 last:border-r-0">
      <div className="flex items-center gap-2 mb-2 opacity-50">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-xl font-bold tracking-tight">{value}</div>
    </div>
  );
}

function HealthGauge({ label, status, progress }: { label: string, status: string, progress: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] items-center">
        <span className="opacity-40 uppercase tracking-wider">{label}</span>
        <span className="font-bold">{status}</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-blue-500" 
        />
      </div>
    </div>
  );
}
