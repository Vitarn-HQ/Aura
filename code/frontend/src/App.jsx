import React, { useState, useEffect } from 'react';
import { Leaf, Zap, TrendingDown, Sun, Wind, Battery, BarChart3, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [stats, setStats] = useState({
    current_usage: 42.5,
    daily_efficiency: 94.2,
    optimization_tip: "Optimizing HVAC systems in North Wing...",
    history: []
  });

  return (
    <div className="min-h-screen bg-[#060a0f] text-slate-200 p-8 font-sans">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]"></div>

      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Leaf className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">AURA</h1>
            <p className="text-[10px] text-emerald-500 uppercase tracking-[0.2em] font-bold">Smart Energy Intelligence</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Zap size={16} className="text-yellow-400" />
            <span className="text-sm font-medium">Grid: Stable</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Sun size={16} className="text-orange-400" />
            <span className="text-sm font-medium">Solar: Active</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border-emerald-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-400 text-sm">Current Consumption</span>
            <TrendingDown className="text-emerald-400" size={18} />
          </div>
          <div className="text-4xl font-bold text-white mb-2">{stats.current_usage} <span className="text-lg text-slate-500 font-normal">kWh</span></div>
          <p className="text-xs text-emerald-500">↓ 12% from last hour</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 border-emerald-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-400 text-sm">Eco Efficiency</span>
            <BarChart3 className="text-blue-400" size={18} />
          </div>
          <div className="text-4xl font-bold text-white mb-2">{stats.daily_efficiency}%</div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-4">
            <motion.div initial={{ width: 0 }} animate={{ width: '94%' }} className="bg-emerald-500 h-full"></motion.div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 bg-emerald-500/5 border-emerald-500/20">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="text-emerald-400" size={18} />
            <span className="text-emerald-400 text-sm font-bold uppercase tracking-wider">AI Optimization</span>
          </div>
          <p className="text-slate-200 text-sm leading-relaxed mb-4">
            {stats.optimization_tip}
          </p>
          <button className="w-full py-2 bg-emerald-500 text-[#060a0f] rounded-lg text-sm font-bold hover:bg-emerald-400 transition">
            Apply Recommendation
          </button>
        </motion.div>

        {/* Large Visualizers */}
        <div className="md:col-span-2 glass-card p-8 min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-lg">Energy Consumption History</h3>
            <div className="flex gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Main Grid</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full"></div> Renewables</span>
            </div>
          </div>
          <div className="flex-1 flex items-end gap-3 px-4">
            {[40, 60, 45, 80, 55, 70, 90, 65, 50, 75, 60, 45].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-500/60 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-[#060a0f] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition">{h}kWh</div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-4 px-2 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            <span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>00:00</span>
          </div>
        </div>

        <div className="glass-card p-8 flex flex-col gap-6">
          <h3 className="font-bold text-lg">Live Sensors</h3>
          <div className="space-y-4">
            {[
              { icon: <Wind size={18} />, label: 'Air Flow', value: '12.4 m/s', color: 'text-blue-400' },
              { icon: <Battery size={18} />, label: 'Battery Storage', value: '88%', color: 'text-emerald-400' },
              { icon: <Zap size={18} />, label: 'HVAC Load', value: '2.4 kW', color: 'text-yellow-400' },
            ].map((sensor, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`${sensor.color} bg-white/5 p-2 rounded-lg`}>{sensor.icon}</div>
                  <span className="text-sm font-medium">{sensor.label}</span>
                </div>
                <span className="font-bold text-white">{sensor.value}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
