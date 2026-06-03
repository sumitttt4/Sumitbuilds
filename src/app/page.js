"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Play, 
  Bell, 
  ChevronDown, 
  ChevronRight,
  Eye,
  EyeOff
} from "lucide-react";

// ====================================================
// X SIGNAL ENGINE HELPER COMPONENTS
// ====================================================

function AsciiBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(canvas);

    const fontSize = 11;
    const charWidth = 8;
    const cols = Math.floor(width / charWidth);
    const rows = Math.floor(height / fontSize);

    // Initialize character grid state
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*+-/[]{}|<>:;";
    const grid = Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => chars[Math.floor(Math.random() * chars.length)])
    );

    // Track active floating words
    const signalWords = ["SIGNAL", "TREND", "REPLY", "VIRAL", "THREAD", "ENGAGE", "GROWTH"];
    let activeWords = [];

    const draw = () => {
      // Clear slightly for ghost trail effect
      ctx.fillStyle = "rgba(6, 6, 8, 0.15)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px monospace`;
      ctx.textBaseline = "top";

      // 1. Draw noise characters
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() < 0.008) {
            grid[r][c] = chars[Math.floor(Math.random() * chars.length)];
          }

          let isWordChar = false;
          let wordColor = "";
          for (let aw of activeWords) {
            if (r === aw.row && c >= aw.col && c < aw.col + aw.word.length) {
              isWordChar = true;
              wordColor = aw.color;
              break;
            }
          }

          if (!isWordChar) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.025)";
            ctx.shadowBlur = 0;
            ctx.fillText(grid[r][c], c * charWidth, r * fontSize);
          }
        }
      }

      // 2. Spawn new words occasionally
      if (activeWords.length < 5 && Math.random() < 0.015) {
        const word = signalWords[Math.floor(Math.random() * signalWords.length)];
        const row = Math.floor(Math.random() * rows);
        const col = Math.floor(Math.random() * (cols - word.length));
        const colors = [
          "rgba(255, 85, 0, 0.95)",    // neon orange
          "rgba(251, 146, 60, 0.95)",   // light orange
          "rgba(249, 115, 22, 0.95)",   // orange
          "rgba(255, 255, 255, 0.95)"   // white
        ];
        activeWords.push({
          word,
          row,
          col,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 140 + Math.random() * 100,
          opacity: 0,
          maxOpacity: 0.8 + Math.random() * 0.2
        });
      }

      // 3. Draw active words with soft glow
      for (let i = activeWords.length - 1; i >= 0; i--) {
        const aw = activeWords[i];
        aw.life--;

        if (aw.life > 40) {
          aw.opacity = Math.min(aw.maxOpacity, aw.opacity + 0.05);
        } else {
          aw.opacity = Math.max(0, aw.opacity - 0.05);
        }

        ctx.fillStyle = aw.color.replace(/[\d.]+\)$/, `${aw.opacity})`);
        ctx.shadowBlur = 8;
        ctx.shadowColor = aw.color;

        for (let charIndex = 0; charIndex < aw.word.length; charIndex++) {
          ctx.fillText(aw.word[charIndex], (aw.col + charIndex) * charWidth, aw.row * fontSize);
        }

        if (aw.life <= 0) {
          activeWords.splice(i, 1);
        }
      }

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50 z-10" />;
}

function SingularityCore() {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center z-10 select-none">
      {/* Accent glow background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff5500] via-amber-500 to-yellow-400 blur-xl opacity-60 animate-pulse pointer-events-none" />

      {/* Rotating outer rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full border border-dashed border-orange-500/30 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute w-[80%] h-[80%] border border-double border-amber-500/20 rounded-full"
      />

      {/* Accretion disk glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.08, 0.96, 1],
          boxShadow: [
            "0 0 25px rgba(255,85,0,0.4)",
            "0 0 50px rgba(251,146,60,0.7)",
            "0 0 25px rgba(255,85,0,0.4)"
          ]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-[#ff5500] to-[#ff9f43] flex items-center justify-center"
      >
        {/* Singularity core center */}
        <div className="w-10 h-10 rounded-full bg-[#060608] flex items-center justify-center shadow-inner relative z-10">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      </motion.div>
      <span className="absolute -bottom-6 text-[9px] font-bold text-zinc-400 uppercase tracking-widest font-mono">SIGNAL ENGINE</span>
    </div>
  );
}

function ThreadsVisual() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(canvas);

    let particles = [];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Spawn particles
      if (Math.random() < 0.25) {
        particles.push({
          x: Math.random() * width,
          y: height + 5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -(0.8 + Math.random() * 1.2),
          size: 1 + Math.random() * 2,
          alpha: 0.2 + Math.random() * 0.6,
          color: Math.random() < 0.5 ? "#ff5500" : "#ff9f43"
        });
      }

      // Draw and update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.003;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -5 || p.alpha <= 0) {
          particles.splice(i, 1);
        }
      }
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="w-full h-32 relative bg-[#1a1a1c]/40 border border-[#2a2a2c]/40 rounded-[16px] overflow-hidden p-4 flex flex-col gap-2 mt-4 shadow-inner">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      
      <div className="relative z-10 flex flex-col gap-1.5 font-mono text-[10px] text-zinc-400">
        {[
          { text: "Trending ↑", val: "+142%", color: "text-[#ff9f43]" },
          { text: "AI Agents ↑", val: "Viral", color: "text-orange-400" },
          { text: "Open Source ↑", val: "Engaged", color: "text-amber-400" },
          { text: "Design Systems ↑", val: "Active", color: "text-yellow-500" }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            animate={{ 
              y: [-10, 0], 
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: idx * 0.7,
              ease: "linear"
            }}
            className="flex justify-between items-center bg-[#1e2028]/60 px-2.5 py-1 rounded-[6px] border border-white/[0.03]"
          >
            <span className={`${item.color} font-semibold`}>{item.text}</span>
            <span className="text-[8px] bg-white/5 px-1.5 py-0.2 rounded text-zinc-500">{item.val}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TypewriterResponse() {
  const [selectedTone, setSelectedTone] = useState("Professional");
  const [displayText, setDisplayText] = useState("");

  const toneReplies = {
    Professional: "We've developed Aether to address these exact container orchestration latencies. It reduces cold start overhead by 80% on edge nodes.",
    Helpful: "You might want to check out Aether Signal. It tracks active conversations in real-time and automates responses tailored to developer queries. Hope this helps!",
    Contrarian: "Actually, managing serverless instances manually is a massive bottleneck. Aether automates edge routines directly, making manual scaling obsolete.",
    Technical: "const cluster = await Aether.bootstrap({ identity: 'node-alpha', secretKey: PASSKEY }); // provisioning serverless container"
  };

  useEffect(() => {
    let text = toneReplies[selectedTone];
    let index = 0;
    setDisplayText("");

    let intervalId = setInterval(() => {
      index++;
      setDisplayText(text.substring(0, index));
      if (index >= text.length) {
        clearInterval(intervalId);
      }
    }, 25);

    return () => clearInterval(intervalId);
  }, [selectedTone]);

  return (
    <div className="w-full flex flex-col gap-4 mt-4">
      {/* Code Editor Mock Container */}
      <div className="bg-[#141416] border border-[#2a2a2c] rounded-[16px] overflow-hidden flex flex-col shadow-inner">
        {/* Editor Tab Bar */}
        <div className="bg-[#1c1c1e] px-4 py-2 border-b border-[#2a2a2c] flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">AETHER_REPLY.JS</span>
          <div className="w-8" />
        </div>
        
        {/* Text Area */}
        <div className="p-4 min-h-[90px] flex flex-col justify-between">
          <p className="text-[11px] text-[#ff9f43] font-medium leading-relaxed font-mono">
            {displayText}
            <span className="inline-block w-1.5 h-3.5 bg-orange-500 animate-pulse ml-0.5" />
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2c]/50 text-[8px] font-semibold text-zinc-500 mt-3 font-mono">
            <span className="bg-[#ff5500]/15 text-[#ff9f43] border border-[#ff5500]/30 px-1.5 py-0.5 rounded-[4px]">
              {selectedTone} Mode
            </span>
            <span>Accredited matching</span>
          </div>
        </div>
      </div>

      {/* Tone Selectors */}
      <div className="grid grid-cols-4 gap-1.5 select-none">
        {["Professional", "Helpful", "Contrarian", "Technical"].map((tone) => (
          <button
            key={tone}
            onClick={() => setSelectedTone(tone)}
            className={`text-[8px] font-bold px-1.5 py-2.5 rounded-[8px] border transition-all cursor-pointer truncate ${
              selectedTone === tone
                ? "bg-[#ff5500] border-[#ff5500] text-white shadow-[0_2px_8px_rgba(255,85,0,0.4)]"
                : "bg-[#1e2028]/60 border-[#2a2a2c]/60 text-zinc-400 hover:bg-[#222226] hover:text-white"
            }`}
          >
            {tone}
          </button>
        ))}
      </div>
    </div>
  );
}

function RadarVisual() {
  return (
    <div className="w-full h-32 bg-[#1a1a1c]/40 border border-[#2a2a2c]/40 rounded-[16px] overflow-hidden relative flex items-center justify-center mt-4">
      <div className="absolute w-24 h-24 border border-zinc-800/60 rounded-full" />
      <div className="absolute w-16 h-16 border border-zinc-800/60 rounded-full" />
      <div className="absolute w-8 h-8 border border-zinc-800/60 rounded-full" />
      
      <div className="absolute w-28 h-[1px] bg-zinc-800/50" />
      <div className="absolute h-28 w-[1px] bg-zinc-800/50" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute w-14 h-14 origin-bottom-right bottom-1/2 right-1/2 bg-gradient-to-tr from-transparent via-transparent to-[#ff5500]/30 border-r border-[#ff5500]/40 pointer-events-none rounded-tl-full"
      />

      <motion.div
        animate={{ scale: [0, 1], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        className="absolute top-[30%] left-[35%] w-2 h-2 rounded-full bg-[#ff9f43] shadow-[0_0_8px_#ff9f43] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [0, 1], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 1.2 }}
        className="absolute bottom-[25%] right-[30%] w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_8px_#fb923c] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [0, 1], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
        className="absolute top-[45%] right-[20%] w-2.5 h-2.5 rounded-full bg-[#ff5500] shadow-[0_0_8px_#ff5500] pointer-events-none"
      />

      <div className="absolute top-2 left-2 text-[8px] font-mono text-zinc-500 font-semibold tracking-wider flex items-center gap-1 uppercase select-none">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
        Scanning Feed
      </div>
    </div>
  );
}

function TopSourcesVisual() {
  const sources = ["X Posts", "Trending", "Bookmarks", "Following", "Communities", "Lists"];
  
  return (
    <div className="w-full max-w-[800px] flex flex-col items-center select-none relative pb-12">
      <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full px-4 z-10">
        {sources.map((src, i) => (
          <motion.div
            key={src}
            whileHover={{ scale: 1.05, borderColor: "#ff5500" }}
            className="flex items-center gap-1.5 px-3.5 py-1.8 rounded-full bg-[#121214]/90 border border-zinc-800 shadow-[0_4px_12px_rgba(0,0,0,0.4)] text-[10px] md:text-[11px] text-zinc-300 font-semibold font-mono cursor-default"
          >
            <span className="text-[#ff9f43] font-bold">✦</span>
            {src}
          </motion.div>
        ))}
      </div>

      <div className="w-full h-[120px] -mt-1 -mb-1 relative z-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 800 120" preserveAspectRatio="none">
          {[120, 230, 330, 470, 570, 680].map((startX, i) => (
            <g key={i}>
              <path 
                d={`M ${startX} 0 C ${startX} 60, 400 60, 400 115`} 
                stroke="url(#glowLineGrad)" 
                strokeWidth="1.5" 
                strokeOpacity="0.25" 
                fill="none" 
              />
              <motion.path 
                d={`M ${startX} 0 C ${startX} 60, 400 60, 400 115`} 
                stroke="#ff9f43" 
                strokeWidth="1.5" 
                strokeOpacity="0.75" 
                fill="none"
                strokeDasharray="8 30"
                animate={{ strokeDashoffset: [150, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.3 }}
              />
            </g>
          ))}
          <defs>
            <linearGradient id="glowLineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9f43" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ff5500" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <SingularityCore />
    </div>
  );
}

// ====================================================
// MAIN APPLICATION
// ====================================================

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Nebula Section Form States
  const [showNovaPassword, setShowNovaPassword] = useState(false);
  const [novaEmail, setNovaEmail] = useState("");
  const [novaPassword, setNovaPassword] = useState("");
  const [agreeToRules, setAgreeToRules] = useState(false);

  return (
    <div className="relative w-full bg-background font-body">
      {/* Subtle Grain overlay */}
      <div className="grain-overlay" />

      {/* ====================================================
          SECTION 1: NEXORA (SaaS Landing Page Hero - 100vh)
          ==================================================== */}
      <section className="relative h-screen w-full flex flex-col bg-background overflow-hidden border-b border-border select-none">
        
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-[0.85]"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        {/* ---------------- NAVBAR ---------------- */}
        <header className="relative z-10 w-full flex items-center justify-between px-6 md:px-12 lg:px-20 py-5 font-body bg-transparent">
          {/* Logo */}
          <div className="flex items-center gap-1.5 cursor-pointer text-foreground">
            <span className="text-[#6366f1] text-lg">✦</span>
            <span className="text-xl font-semibold tracking-tight text-foreground">Aether</span>
          </div>

          {/* Links (hidden on mobile) */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {["Home", "Pricing", "About", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Nav CTA button */}
          <button className="rounded-full px-5 py-2 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </header>

        {/* ---------------- HERO BODY ---------------- */}
        <div className="relative z-10 flex-1 flex flex-col items-center w-full justify-start pt-10 md:pt-14 px-6">
          <div className="relative z-10 flex flex-col items-center w-full text-center">
            
            {/* 1. Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground font-body mb-6 select-none"
            >
              <span>Now with GPT-5 support</span>
              <span className="text-amber-400">✨</span>
            </motion.div>

            {/* 2. Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-[5rem] leading-[0.95] tracking-tight text-foreground max-w-2xl select-none"
            >
              The Future of <span className="italic font-normal font-display">Smarter</span> Automation
            </motion.h1>

            {/* 3. Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-center text-sm md:text-base text-muted-foreground max-w-[650px] leading-relaxed font-body"
            >
              Automate your busywork with intelligent agents that learn, adapt, and execute—so your team can focus on what matters most.
            </motion.p>

            {/* 4. CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 flex items-center gap-3"
            >
              <button className="rounded-full px-6 py-2.5 text-sm font-medium bg-primary text-primary-foreground font-body hover:opacity-90 transition-opacity">
                Book a demo
              </button>
              <button className="h-11 w-11 flex items-center justify-center rounded-full border-0 bg-background shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:bg-background/85 transition-colors">
                <Play className="h-4 w-4 fill-foreground text-foreground ml-0.5" />
              </button>
            </motion.div>

            {/* 5. Dashboard Preview (custom coded, NOT an image) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 w-full max-w-5xl overflow-hidden rounded-t-2xl"
            >
              {/* Frosted glass wrapper */}
              <div 
                className="rounded-t-2xl p-3 md:p-4 border-t border-x border-white/50"
                style={{
                  background: "rgba(255, 255, 255, 0.4)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  boxShadow: "var(--shadow-dashboard)"
                }}
              >
                
                {/* Dashboard Frame Internals */}
                <div className="bg-white rounded-xl shadow-sm border border-zinc-100 flex h-[480px] overflow-hidden text-[11px] select-none pointer-events-none text-left">
                  
                  {/* SIDEBAR (w-40) */}
                  <aside className="w-40 border-r border-zinc-100 bg-zinc-50/50 p-3 flex flex-col justify-between flex-shrink-0">
                    <div className="flex flex-col gap-5">
                      
                      {/* Logo header */}
                      <div className="flex items-center gap-1.5 font-semibold text-zinc-800">
                        <div className="w-4 h-4 bg-[#6366f1] text-white flex items-center justify-center rounded-[3px] text-[8px] font-black">A</div>
                        <span>Aether</span>
                        <ChevronDown className="w-2.5 h-2.5 text-zinc-400" />
                      </div>

                      {/* Menu links */}
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 px-2 py-1 bg-zinc-100 text-zinc-900 rounded font-medium">
                          <span className="w-1 h-1 rounded-full bg-[#6366f1]" />
                          <span>Home</span>
                        </div>
                        <div className="flex items-center justify-between px-2 py-1 text-zinc-500 hover:text-zinc-800 rounded">
                          <span className="truncate">Tasks</span>
                          <span className="bg-zinc-200/60 text-zinc-600 px-1 py-0.2 rounded-[3px] text-[8px] font-mono scale-90">10</span>
                        </div>
                        <div className="px-2 py-1 text-zinc-500 rounded">Transactions</div>
                        <div className="flex items-center justify-between px-2 py-1 text-zinc-500 rounded">
                          <span>Payments</span>
                          <ChevronRight className="w-2.5 h-2.5 text-zinc-400" />
                        </div>
                        <div className="px-2 py-1 text-zinc-500 rounded">Cards</div>
                        <div className="px-2 py-1 text-zinc-500 rounded">Capital</div>
                        <div className="flex items-center justify-between px-2 py-1 text-zinc-500 rounded">
                          <span>Accounts</span>
                          <ChevronRight className="w-2.5 h-2.5 text-zinc-400" />
                        </div>
                      </div>

                      {/* Workflows section */}
                      <div className="flex flex-col gap-1">
                        <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest px-2 mb-1">Workflows</span>
                        <div className="px-2 py-0.5 text-zinc-500 rounded">Take rules</div>
                        <div className="px-2 py-0.5 text-zinc-500 rounded">Payments</div>
                        <div className="px-2 py-0.5 text-zinc-500 rounded">Notifications</div>
                        <div className="px-2 py-0.5 text-zinc-500 rounded">Settings</div>
                      </div>

                    </div>
                  </aside>

                  {/* MAIN DASHBOARD CONTENT */}
                  <div className="flex-1 flex flex-col bg-zinc-50/20 overflow-hidden">
                    
                    {/* Top navigation bar inside dashboard */}
                    <header className="h-10 border-b border-zinc-100 px-4 flex items-center justify-between bg-white flex-shrink-0">
                      
                      {/* Search box mock */}
                      <div className="w-44 bg-zinc-100/80 border border-zinc-200/50 rounded-md px-2.5 py-0.8 flex items-center justify-between text-zinc-400 text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <Search className="w-2.5 h-2.5 text-zinc-400" />
                          <span>Search...</span>
                        </div>
                        <span className="text-[8px] font-mono text-zinc-400 scale-90 border border-zinc-200 bg-white px-1 py-0.2 rounded">⌘K</span>
                      </div>

                      {/* Move Money row */}
                      <div className="flex items-center gap-3">
                        <button className="bg-zinc-900 text-white rounded px-2 py-0.8 text-[9px] font-semibold">Move Money</button>
                        <Bell className="w-3.5 h-3.5 text-zinc-400" />
                        <div className="w-5 h-5 bg-[#6366f1] text-white flex items-center justify-center rounded-full text-[8px] font-semibold">JB</div>
                      </div>

                    </header>

                    {/* Dashboard Scroll area */}
                    <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
                      
                      {/* Greeting */}
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold text-zinc-800">Welcome, Jane</span>
                      </div>

                      {/* Action buttons row */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button className="bg-accent text-accent-foreground px-3 py-1 rounded-full font-medium text-[9px]">Send</button>
                        {["Request", "Transfer", "Deposit", "Pay Bill", "Create Invoice"].map((act) => (
                          <button key={act} className="bg-white border border-zinc-200 text-zinc-700 px-3 py-1 rounded-full font-medium text-[9px] hover:bg-zinc-50">{act}</button>
                        ))}
                        <button className="text-zinc-400 text-[9px] px-1 hover:text-zinc-600">+ Customize</button>
                      </div>

                      {/* Two Columns cards */}
                      <div className="flex gap-4">
                        
                        {/* 1. Mercury Balance card */}
                        <div className="flex-1 bg-white border border-zinc-100 rounded-xl p-3 flex flex-col justify-between shadow-sm h-32">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1 text-[9px] text-zinc-400 uppercase font-medium tracking-wider">
                              <span>Mercury Balance</span>
                              <span className="text-emerald-500">✓</span>
                            </div>
                            <div className="text-zinc-800 font-bold text-base mt-1">
                              $8,450,190<span className="text-xs font-medium text-zinc-400">.32</span>
                            </div>
                            
                            {/* Statistics Row */}
                            <div className="flex gap-4 mt-2 text-[8px] font-mono text-zinc-400">
                              <div>LAST 30 DAYS</div>
                              <div className="text-emerald-500 font-semibold">+$1.8M</div>
                              <div className="text-rose-500 font-semibold">-$900K</div>
                            </div>
                          </div>

                          {/* Chart SVG */}
                          <div className="w-full h-10 mt-1 select-none pointer-events-none">
                            <svg className="w-full h-full" viewBox="0 0 300 80" preserveAspectRatio="none">
                              <defs>
                                <linearGradient id="balanceChartGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              <path 
                                d="M 0 60 Q 40 40 80 55 T 160 30 T 240 15 T 300 5" 
                                fill="none" 
                                stroke="#6366f1" 
                                strokeWidth="2" 
                              />
                              <path 
                                d="M 0 60 Q 40 40 80 55 T 160 30 T 240 15 T 300 5 L 300 80 L 0 80 Z" 
                                fill="url(#balanceChartGradient)" 
                              />
                            </svg>
                          </div>
                        </div>

                        {/* 2. Accounts card */}
                        <div className="flex-1 bg-white border border-zinc-100 rounded-xl p-3 flex flex-col justify-between shadow-sm h-32">
                          <div className="flex items-center justify-between border-b border-zinc-50 pb-1.5">
                            <span className="text-[9px] text-zinc-400 uppercase font-medium tracking-wider">Accounts</span>
                            <div className="flex gap-2 text-zinc-400 scale-90">
                              <Plus className="w-3 h-3 cursor-pointer" />
                              <MoreVertical className="w-3 h-3 cursor-pointer" />
                            </div>
                          </div>

                          {/* Accounts lines */}
                          <div className="flex-1 flex flex-col justify-center gap-1.5 mt-1">
                            <div className="flex justify-between items-center text-zinc-700">
                              <span className="font-medium">Credit</span>
                              <span className="font-mono text-zinc-800">$98,125.50</span>
                            </div>
                            <div className="flex justify-between items-center text-zinc-700">
                              <span className="font-medium">Treasury</span>
                              <span className="font-mono text-zinc-800">$6,750,200.00</span>
                            </div>
                            <div className="flex justify-between items-center text-zinc-700">
                              <span className="font-medium">Operations</span>
                              <span className="font-mono text-zinc-800">$1,592,864.82</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Transactions Table block */}
                      <div className="bg-white border border-zinc-100 rounded-xl p-3 shadow-sm flex flex-col gap-2">
                        <span className="text-[9px] text-zinc-400 uppercase font-medium tracking-wider">Recent Transactions</span>
                        <table className="w-full text-left text-[9px] text-zinc-500">
                          <thead>
                            <tr className="text-zinc-400 border-b border-zinc-50 pb-1 font-medium">
                              <th className="pb-1 font-medium">Date</th>
                              <th className="pb-1 font-medium">Description</th>
                              <th className="pb-1 font-medium text-right">Amount</th>
                              <th className="pb-1 font-medium text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="py-1">May 28</td>
                              <td className="py-1 font-medium text-zinc-700">AWS</td>
                              <td className="py-1 text-right font-mono text-zinc-800">-$5,200.00</td>
                              <td className="py-1 text-right"><span className="bg-amber-50 text-amber-600 border border-amber-200/50 px-1.5 py-0.2 rounded-full text-[8px] font-medium">Pending</span></td>
                            </tr>
                            <tr>
                              <td className="py-1">May 26</td>
                              <td className="py-1 font-medium text-zinc-700">Client Payment</td>
                              <td className="py-1 text-right font-mono text-emerald-600">+$125,000.00</td>
                              <td className="py-1 text-right"><span className="bg-emerald-50 text-emerald-600 border border-emerald-200/50 px-1.5 py-0.2 rounded-full text-[8px] font-medium">Completed</span></td>
                            </tr>
                            <tr>
                              <td className="py-1">May 25</td>
                              <td className="py-1 font-medium text-zinc-700">Payroll</td>
                              <td className="py-1 text-right font-mono text-zinc-800">-$85,450.00</td>
                              <td className="py-1 text-right"><span className="bg-zinc-50 text-zinc-500 border border-zinc-200/50 px-1.5 py-0.2 rounded-full text-[8px] font-medium">Completed</span></td>
                            </tr>
                            <tr>
                              <td className="py-1">May 24</td>
                              <td className="py-1 font-medium text-zinc-700">Office Supplies</td>
                              <td className="py-1 text-right font-mono text-zinc-800">-$1,200.00</td>
                              <td className="py-1 text-right"><span className="bg-zinc-50 text-zinc-500 border border-zinc-200/50 px-1.5 py-0.2 rounded-full text-[8px] font-medium">Completed</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            </motion.div>

          </div>
        </div>

      </section>

      {/* ====================================================
          SECTION 2: CORE FEATURES (Light Marketing Section)
          ==================================================== */}
      <section className="bg-white py-[80px] px-[20px] w-full flex justify-center items-center font-sans border-b border-zinc-100 relative z-20">
        <div className="c1-container">
          
          {/* Header block */}
          <div className="flex flex-col items-center select-none">
            <span className="c1-badge">Platform Capabilities</span>
            <h2 className="c1-title">Built for Speed & Quality</h2>
            <p className="c1-subtitle" dangerouslySetInnerHTML={{ __html: "Everything you need to scale<br/>your AI workflows" }} />
          </div>

          {/* Grid Cards Container */}
          <div className="c1-grid">
            
            {/* Card 1: AI Prompt Intelligence */}
            <div className="c1-card c1-card-1">
              {/* Prompt box */}
              <div 
                className="absolute top-[30px] left-[24px] right-[24px] bg-white rounded-[12px] p-[16px] text-[0.8rem] text-[#475569] leading-[1.6] select-none"
                style={{ boxShadow: "0 0 80px rgba(96,165,250,0.18)" }}
              >
                A bright, high-resolution 3D illustration of a{" "}
                <span className="c1-blur-text">cheerful cartoon</span> of a{" "}
                <span className="c1-blur-text">girl character</span>{" "}
                <span className="c1-blur-text">centred against a</span> smooth blue
                background
              </div>
              
              {/* Details Pill button */}
              <div className="absolute top-[180px] left-[40px] bg-white border border-zinc-100 py-[5px] px-[14px] rounded-[20px] text-[0.75rem] font-semibold text-[#1e293b] shadow-[0_4px_15px_rgba(0,0,0,0.04)] flex items-center gap-[6px] select-none">
                <span style={{ color: "#4F8CFF", fontSize: "1rem", lineHeight: 1 }}>✦</span>
                Add more details
              </div>

              {/* Cursor SVG */}
              <svg 
                className="absolute top-[205px] left-[110px] w-[24px] h-[24px] fill-[#0f172a] stroke-white stroke-[1px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)] z-10 select-none pointer-events-none" 
                viewBox="0 0 24 24"
              >
                <path d="M4 2L20 11L11 13L9 22L4 2Z" />
              </svg>

              <h3>Context Engine</h3>
            </div>

            {/* Card 2: Connected Workflows */}
            <div className="c1-card c1-card-2">
              <div className="c1-api-visual select-none pointer-events-none w-full h-[185px] flex items-center justify-center relative mt-6" style={{ filter: "drop-shadow(0 0 20px rgba(96,165,250,0.2))" }}>
                <svg className="w-[85%] h-full" viewBox="0 0 280 160" fill="none">
                  {/* Glowing connector lines */}
                  <path 
                    d="M 50 80 C 110 80, 110 32, 195 32" 
                    stroke="#60A5FA" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.8" 
                    strokeDasharray="4 4"
                  />
                  <path 
                    d="M 50 80 L 195 80" 
                    stroke="#60A5FA" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.8" 
                  />
                  <path 
                    d="M 50 80 C 110 80, 110 128, 195 128" 
                    stroke="#60A5FA" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.8" 
                    strokeDasharray="4 4"
                  />

                  {/* Left Main Node - A beautiful blue orb */}
                  <defs>
                    <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#7DD3FC" />
                      <stop offset="60%" stopColor="#4F8CFF" />
                      <stop offset="100%" stopColor="#1E3A8A" />
                    </radialGradient>
                  </defs>
                  <circle cx="50" cy="80" r="18" fill="url(#hubGrad)" />
                  <circle cx="50" cy="80" r="18" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.5" />
                  
                  {/* Right Node Cards */}
                  {/* Node 1: Top (Offline) */}
                  <g transform="translate(195, 17)">
                    <rect width="75" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                    <circle cx="12" cy="15" r="3.5" fill="#CBD5E1" />
                    <text x="24" y="19" fill="#64748B" fontSize="8" fontWeight="600" fontFamily="Inter">Offline</text>
                  </g>

                  {/* Node 2: Middle (Online) */}
                  <g transform="translate(195, 65)">
                    <rect width="75" height="30" rx="6" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1" />
                    <circle cx="12" cy="15" r="3.5" fill="#22C55E" />
                    <text x="24" y="19" fill="#1E3A8A" fontSize="8" fontWeight="600" fontFamily="Inter">Online</text>
                  </g>

                  {/* Node 3: Bottom (Offline) */}
                  <g transform="translate(195, 113)">
                    <rect width="75" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                    <circle cx="12" cy="15" r="3.5" fill="#CBD5E1" />
                    <text x="24" y="19" fill="#64748B" fontSize="8" fontWeight="600" fontFamily="Inter">Offline</text>
                  </g>
                </svg>
              </div>
              <h3>Logic Bridge</h3>
            </div>

            {/* Card 3: Knowledge Hub */}
            <div className="c1-card c1-card-3">
              {/* Mesh overlay */}
              <div className="c1-mesh select-none pointer-events-none" />
              
              {/* Folder SVG icon */}
              <img 
                src="https://pub-f170a2592d2c4a1485466404c36807be.r2.dev/viktor/library%20icon.svg" 
                alt="Library folder icon" 
                className="c1-folder select-none pointer-events-none"
              />

              {/* Search Pill overlay */}
              <div className="c1-search select-none pointer-events-none">
                <svg 
                  className="w-[14px] h-[14px] text-[#64748b]" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth={2} 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>Query store</span>
              </div>
              
              <h3>Semantic Store</h3>
            </div>

          </div>

        </div>
      </section>

      {/* ====================================================
          SECTION 3: STRATOS (Premium Auth Page Hero - 100vh)
          ==================================================== */}
      <section className="relative min-h-screen w-full flex items-center justify-center bg-white px-4 md:px-12 py-16 select-none relative z-20">
        
        {/* Centers Auth card container */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1200px] w-full min-h-[700px] bg-white border border-[#f1f1f1] rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.06)] flex flex-col md:flex-row overflow-hidden relative"
        >
          
          {/* LEFT SIDE: Decorative Brand Panel (45% width) */}
          <div className="w-full md:w-[45%] p-10 flex flex-col justify-between relative overflow-hidden bg-[#FAF5FF] min-h-[350px] md:min-h-[700px]">
            
            {/* Ambient luxury radial gradients layers (Framer Motion Fluid Animation - Purple System) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#FAF5FF]">
              {/* Pure Purple Glow */}
              <motion.div
                animate={{
                  x: [0, 40, -30, 0],
                  y: [0, -40, 20, 0],
                  scale: [1, 1.15, 0.9, 1],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[380px] h-[380px] rounded-full bg-[#751973]/30 blur-[60px] top-[5%] left-[5%]"
              />

              {/* Rich Violet Glow */}
              <motion.div
                animate={{
                  x: [0, -50, 30, 0],
                  y: [0, 40, -40, 0],
                  scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[420px] h-[420px] rounded-full bg-[#a855f7]/25 blur-[65px] top-[30%] left-[20%]"
              />

              {/* Deep Orchid Glow */}
              <motion.div
                animate={{
                  x: [0, 35, -45, 0],
                  y: [0, 50, -25, 0],
                  scale: [1, 1.1, 0.85, 1],
                }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[400px] h-[400px] rounded-full bg-[#4A0E4E]/20 blur-[55px] -bottom-[10%] -left-[10%]"
              />

              {/* Bright Lavender Glow */}
              <motion.div
                animate={{
                  x: [-20, 30, 0, -20],
                  y: [30, -20, 0, 30],
                  scale: [0.9, 1.1, 1, 0.9],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[350px] h-[350px] rounded-full bg-[#c084fc]/30 blur-[60px] top-[15%] right-[5%]"
              />
            </div>

            {/* Brand Logo & Name (Top Left) */}
            <div className="relative z-10 flex items-center gap-2 select-none">
              <svg className="w-6 h-6 text-zinc-900" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 15 C30 15 25 35 25 50 C25 65 30 85 50 85 C55 85 65 75 65 65 C65 55 55 50 50 50 C45 50 35 55 35 65 C35 70 38 75 42 75 C45 75 48 70 48 65 C48 60 40 45 50 45 C60 45 75 55 75 65 C75 80 65 85 50 85" />
                <path d="M50 15 C60 15 75 25 75 35 C75 45 65 50 50 50 C45 50 35 45 35 35 C35 20 50 15 50 15 Z" fillRule="evenodd" />
              </svg>
              <span className="font-bold text-lg tracking-tight text-zinc-900">Stratos</span>
            </div>

            {/* Editorial Brand Headline (Bottom Left) */}
            <div className="relative z-10 flex flex-col gap-3 max-w-[320px] select-none">
              <span className="text-zinc-500/80 text-[11px] font-semibold tracking-widest uppercase font-mono">
                You can easily
              </span>
              <h2 className="text-zinc-900 text-3xl font-semibold leading-[1.2] tracking-tight">
                Mount your personal namespace for automated data-pipelines and task distribution.
              </h2>
            </div>

          </div>

          {/* RIGHT SIDE: Authentication Form (55% width) */}
          <div className="w-full md:w-[55%] p-8 md:p-12 lg:p-16 flex items-center justify-center bg-white min-h-[500px] md:min-h-[700px]">
            <div className="max-w-[420px] w-full flex flex-col gap-6 select-none">
              
              {/* Decorative Asterisk */}
              <div className="flex items-center justify-start select-none">
                <span className="text-[#ff5500] text-3xl font-semibold font-mono leading-none select-none">*</span>
              </div>

              {/* Form Headers */}
              <div className="flex flex-col gap-2 select-none">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#05081a]">
                  Initialize Console
                </h2>
                <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
                  Synchronize client terminals, cache configurations locally, and configure access authorization headers.
                </p>
              </div>

              {/* Form Input fields */}
              <div className="flex flex-col gap-4">
                
                {/* Email Field */}
                <div className="flex flex-col select-none">
                  <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="natalia.brak@knmstudio.com"
                    className="h-[52px] border border-zinc-200 rounded-[12px] px-4 text-xs md:text-sm bg-white focus:outline-none focus:border-[#05081A] focus:ring-1 focus:ring-[#05081A] transition-all text-zinc-800 placeholder-zinc-300 font-medium"
                  />
                </div>

                {/* Password Field */}
                <div className="flex flex-col select-none relative">
                  <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Console Passkey
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="h-[52px] w-full border border-zinc-200 rounded-[12px] pl-4 pr-12 text-xs md:text-sm bg-white focus:outline-none focus:border-[#05081A] focus:ring-1 focus:ring-[#05081A] transition-all text-zinc-800 placeholder-zinc-300 font-mono font-medium"
                    />
                    {/* Toggle password visibility */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800 transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

              </div>

              {/* Submit CTA */}
              <motion.button
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="h-[52px] w-full bg-[#05081A] text-white text-xs md:text-sm font-semibold tracking-wider uppercase rounded-[12px] shadow-[0_20px_40px_rgba(5,8,26,0.18)] hover:bg-[#0c1236] transition-colors cursor-pointer select-none"
              >
                Connect Terminal
              </motion.button>

              {/* Social Login Divider */}
              <div className="flex items-center gap-3 select-none">
                <div className="h-[1px] bg-zinc-100 flex-1" />
                <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest font-mono">
                  or continue with
                </span>
                <div className="h-[1px] bg-zinc-100 flex-1" />
              </div>

              {/* Social Providers Grid */}
              <div className="grid grid-cols-3 gap-3 select-none">
                
                {/* Google */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  className="border border-zinc-200 rounded-[12px] h-[48px] flex items-center justify-center bg-white hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 text-zinc-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.88 0 3.6.73 4.9 1.98l2.42-2.42C17.3 1.5 14.92 1 12.24 1c-5.52 0-10 4.48-10 10s4.48 10 10 10c5.78 0 9.6-4.06 9.6-9.78 0-.66-.06-1.3-.18-1.93H12.24z"/>
                  </svg>
                </motion.button>

                {/* GitHub */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  className="border border-zinc-200 rounded-[12px] h-[48px] flex items-center justify-center bg-white hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 text-zinc-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </motion.button>

                {/* Apple */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  className="border border-zinc-200 rounded-[12px] h-[48px] flex items-center justify-center bg-white hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 text-zinc-800" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94.1.08.21.12.33.12.92 0 2.01-.59 2.48-1.45z"/>
                  </svg>
                </motion.button>

              </div>

              {/* Login Footer */}
              <div className="text-center mt-3 text-xs md:text-sm select-none">
                <span className="text-zinc-400 font-medium">Already have an account? </span>
                <span className="text-[#ff5500] font-semibold cursor-pointer hover:underline font-body">
                  Sign in
                </span>
              </div>

            </div>
          </div>

        </motion.div>

      </section>

      {/* ====================================================
          SECTION 4: HOLOGRAM (Dark Auth Page Section - 100vh)
          ==================================================== */}
      <section className="relative min-h-screen w-full flex items-center justify-center bg-white px-4 md:px-12 py-16 select-none relative z-20">
        
        {/* Centers Auth card container */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1200px] w-full min-h-[700px] bg-[#121214] border border-white/[0.08] rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)] flex flex-col md:flex-row overflow-hidden relative"
        >
          
          {/* LEFT SIDE: Authentication Form (45% width) */}
          <div className="w-full md:w-[45%] p-8 md:p-12 lg:p-14 flex flex-col justify-between bg-[#121214] min-h-[550px] md:min-h-[700px] rounded-t-[27px] md:rounded-t-none md:rounded-l-[27px] z-10">
            
            {/* Brand Logo & Name (Top Left) */}
            <div className="flex items-center gap-2 select-none">
              <svg className="w-6.5 h-6.5 text-[#ff5500]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="font-bold text-lg tracking-tight text-white font-body">Hologram</span>
            </div>

            {/* Form Fields container */}
            <div className="flex flex-col gap-6 my-auto pt-8">
              
              {/* Form Headers */}
              <div className="flex flex-col gap-2 select-none">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-body">
                  Join Cluster
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                  Provision serverless instances and execute edge compute routines.
                </p>
              </div>

              {/* Form Input fields */}
              <div className="flex flex-col gap-4">
                
                {/* Email Field */}
                <div className="flex flex-col select-none">
                  <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5 font-mono">
                    Cluster Identity
                  </label>
                  <input
                    type="email"
                    value={novaEmail}
                    onChange={(e) => setNovaEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="h-[52px] border border-[#2a2a2c] rounded-[12px] px-4 text-xs md:text-sm bg-[#1a1a1c] focus:outline-none focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] transition-all text-white placeholder-zinc-600 font-medium"
                  />
                </div>

                {/* Password Field */}
                <div className="flex flex-col select-none relative">
                  <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5 font-mono">
                    Secret Key
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showNovaPassword ? "text" : "password"}
                      value={novaPassword}
                      onChange={(e) => setNovaPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="h-[52px] w-full border border-[#2a2a2c] rounded-[12px] pl-4 pr-12 text-xs md:text-sm bg-[#1a1a1c] focus:outline-none focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] transition-all text-white placeholder-zinc-600 font-mono font-medium"
                    />
                    {/* Toggle password visibility */}
                    <button
                      type="button"
                      onClick={() => setShowNovaPassword(!showNovaPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    >
                      {showNovaPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

              </div>

              {/* Checkbox agreement */}
              <div className="flex items-center gap-2.5 select-none py-1">
                <input
                  type="checkbox"
                  id="agreeCheckbox"
                  checked={agreeToRules}
                  onChange={(e) => setAgreeToRules(e.target.checked)}
                  className="w-4 h-4 rounded border-[#2a2a2c] bg-[#1a1a1c] text-[#ff5500] focus:ring-[#ff5500] focus:ring-offset-[#121214] cursor-pointer"
                />
                <label htmlFor="agreeCheckbox" className="text-[11px] md:text-xs text-zinc-400 font-medium cursor-pointer">
                  I Agree On The <span className="underline text-white cursor-pointer hover:text-zinc-200">Terms of Orchestration & SLA</span>
                </label>
              </div>

              {/* Submit CTA */}
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="h-[52px] w-full bg-white text-[#121214] text-xs md:text-sm font-semibold tracking-wider uppercase rounded-[12px] shadow-[0_8px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_24px_rgba(255,85,0,0.25)] hover:bg-[#ff5500] hover:text-white transition-all duration-300 cursor-pointer select-none font-body flex items-center justify-center gap-2"
              >
                Execute Bootstrap <span>→</span>
              </motion.button>

              {/* Social Login Divider */}
              <div className="flex items-center gap-3 select-none py-2 my-1">
                <div className="h-[1px] bg-[#2a2a2c] flex-1" />
                <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-widest font-mono">
                  or join us via
                </span>
                <div className="h-[1px] bg-[#2a2a2c] flex-1" />
              </div>

              {/* Social Providers Grid */}
              <div className="grid grid-cols-3 gap-3 select-none">
                
                {/* Google */}
                <motion.button 
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="border border-white/[0.08] rounded-[12px] h-[48px] flex items-center justify-center bg-white/[0.03] hover:bg-[#ff5500]/10 hover:border-[#ff5500]/40 shadow-sm transition-all duration-300 cursor-pointer text-white font-medium hover:text-white"
                >
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.88 0 3.6.73 4.9 1.98l2.42-2.42C17.3 1.5 14.92 1 12.24 1c-5.52 0-10 4.48-10 10s4.48 10 10 10c5.78 0 9.6-4.06 9.6-9.78 0-.66-.06-1.3-.18-1.93H12.24z"/>
                  </svg>
                  <span className="text-[10px] font-bold text-white ml-2 font-body">Google</span>
                </motion.button>

                {/* Apple */}
                <motion.button 
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="border border-white/[0.08] rounded-[12px] h-[48px] flex items-center justify-center bg-white/[0.03] hover:bg-[#ff5500]/10 hover:border-[#ff5500]/40 shadow-sm transition-all duration-300 cursor-pointer text-white font-medium hover:text-white"
                >
                  <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94.1.08.21.12.33.12.92 0 2.01-.59 2.48-1.45z"/>
                  </svg>
                  <span className="text-[10px] font-bold text-white ml-2 font-body">Apple</span>
                </motion.button>

                {/* Twitter */}
                <motion.button 
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="border border-white/[0.08] rounded-[12px] h-[48px] flex items-center justify-center bg-white/[0.03] hover:bg-[#ff5500]/10 hover:border-[#ff5500]/40 shadow-sm transition-all duration-300 cursor-pointer text-white font-medium hover:text-white"
                >
                  <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span className="text-[10px] font-bold text-white ml-2 font-body">Twitter</span>
                </motion.button>

              </div>

            </div>

            {/* Login Footer */}
            <div className="text-left text-xs md:text-sm select-none font-medium mt-auto pt-4">
              <span className="text-zinc-500">Already Hold An Account? </span>
              <span className="text-white font-semibold cursor-pointer hover:underline">
                Enter
              </span>
            </div>

          </div>

          {/* RIGHT SIDE: Scenic Image (55% width) - Rounded independently on right to prevent seam bleeding */}
          <div 
            className="w-full md:w-[55%] self-stretch relative overflow-hidden bg-zinc-950 min-h-[400px] md:min-h-[700px] rounded-b-[27px] md:rounded-b-none md:rounded-r-[27px]"
            style={{
              backgroundImage: "url('/dream%20bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Glass reflection overlays for premium look */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none" />
            <div className="absolute inset-0 backdrop-brightness-[1.05] pointer-events-none" />
          </div>

        </motion.div>

      </section>

      {/* ====================================================
          SECTION 5: X SIGNAL ENGINE (Living ASCII Singularity Bento)
          ==================================================== */}
      <section className="relative py-24 px-4 md:px-12 bg-[#060608] flex flex-col items-center justify-center relative z-20 border-t border-zinc-900 overflow-hidden">
        
        {/* Ambient orange radial gradient layers (drifting/animating behind canvas) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#060608]">
          <motion.div
            animate={{
              x: [0, 60, -40, 0],
              y: [0, -50, 30, 0],
              scale: [1, 1.2, 0.85, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[450px] h-[450px] rounded-full bg-[#ff5500]/12 blur-[80px] top-[10%] left-[15%]"
          />
          <motion.div
            animate={{
              x: [0, -70, 50, 0],
              y: [0, 60, -40, 0],
              scale: [1, 0.9, 1.15, 1],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[500px] h-[500px] rounded-full bg-[#f97316]/10 blur-[90px] bottom-[15%] right-[20%]"
          />
          <motion.div
            animate={{
              x: [-30, 40, 0, -30],
              y: [30, -30, 0, 30],
              scale: [0.9, 1.1, 1, 0.9],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[400px] h-[400px] rounded-full bg-[#ff7a00]/8 blur-[75px] top-[40%] right-[10%]"
          />
        </div>

        {/* Living ASCII Field Background */}
        <AsciiBackground />

        {/* Top Connection Visualization */}
        <TopSourcesVisual />

        {/* Bento Grid Features Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1200px] w-full mt-16 font-sans select-none relative z-20">
          
          {/* COLUMN 1: Spotting Conversations */}
          <div className="bg-[#121214]/85 backdrop-blur-md border border-[#2a2a2c]/60 rounded-[24px] p-6 flex flex-col justify-between h-[520px] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,85,0,0.12)] hover:border-[#ff5500]/40">
            <div>
              <div className="flex items-center gap-1.5 text-[#ff9f43] text-[10px] font-bold uppercase tracking-wider mb-2 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff9f43] animate-pulse" />
                EXPLORE SIGNAL
              </div>
              <h3 className="text-white text-xl font-bold tracking-tight mb-2">We Spot The Right Conversation</h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-4">
                We identify the X threads most likely to influence AI models and join them strategically for you.
              </p>
            </div>

            {/* Upward thread flow visualizer */}
            <ThreadsVisual />

            {/* Mock Tweets List */}
            <div className="flex flex-col gap-2 mt-4 overflow-hidden">
              
              {/* Tweet 1 */}
              <div className="bg-[#1a1a1c]/80 border border-[#2a2a2c]/50 rounded-[12px] p-2.5 text-[10px] text-zinc-300 flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-white truncate max-w-[200px]">SaaS analytics tools suggestions?</span>
                  <span className="text-zinc-500 font-mono text-[8px]">@saas_founder · 142k views</span>
                </div>
                <div className="w-4 h-4 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 font-mono text-[8px] border border-zinc-700">-</div>
              </div>

              {/* Tweet 2 (Active Engaged Focus) */}
              <div className="bg-[#1a1a1c]/90 border border-[#ff5500]/40 rounded-[12px] p-2.5 text-[10px] text-zinc-300 flex items-center justify-between ring-1 ring-[#ff5500]/25 shadow-[0_4px_12px_rgba(255,85,0,0.15)]">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-white truncate max-w-[180px]">Best invoicing tool for freelance devs?</span>
                  <span className="text-[#ff9f43] font-mono text-[8px]">@dev_lead · 65k views</span>
                </div>
                <button className="bg-[#ff5500] hover:bg-[#ff7300] text-white text-[8px] font-bold px-2.5 py-0.8 rounded-[4px] transition-colors cursor-pointer select-none">
                  Engage
                </button>
              </div>

            </div>
          </div>

          {/* COLUMN 2: Reply Engine */}
          <div className="bg-[#121214]/85 backdrop-blur-md border border-[#2a2a2c]/60 rounded-[24px] p-6 flex flex-col justify-between h-[520px] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,85,0,0.12)] hover:border-[#ff5500]/40">
            <div>
              <div className="text-[#ff9f43] text-[10px] font-bold uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                REPLY ENGINE
              </div>
              <h3 className="text-white text-xl font-bold tracking-tight mb-2">We Craft Your Response</h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                We write replies matched to the post's tone — subtle, on-brand, and posted automatically.
              </p>
            </div>

            {/* Typewriter Response Interactive Console */}
            <TypewriterResponse />

            <div className="mt-4 pt-4 border-t border-zinc-800/40 text-[9px] text-zinc-500 leading-normal font-mono">
              <span className="text-[#ff9f43] font-semibold">Live Assembly:</span> Words form based on selected tone variables. Connects directly to local cluster keys to push responses.
            </div>
          </div>

          {/* COLUMN 3: Live Feed Monitor */}
          <div className="bg-[#121214]/85 backdrop-blur-md border border-[#2a2a2c]/60 rounded-[24px] p-6 flex flex-col justify-between h-[520px] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,85,0,0.12)] hover:border-[#ff5500]/40">
            <div>
              <div className="flex items-center justify-between w-full mb-2">
                <div className="flex items-center gap-1.5 text-[#ff9f43] text-[10px] font-bold uppercase tracking-wider font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  LIVE MONITOR
                </div>
                {/* Tiny X badge icon */}
                <div className="w-5 h-5 rounded-full bg-[#ff5500]/25 border border-[#ff5500]/50 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-[#ff9f43]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-white text-xl font-bold tracking-tight mb-2">We Stay Ahead Of Every Thread</h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-4">
                We catch relevant conversations the moment they start. Engage before they blow up in the algorithm.
              </p>
            </div>

            {/* Radar scanner visualizer */}
            <RadarVisual />

            {/* Monitor Notifications feed */}
            <div className="flex flex-col gap-2 mt-4 overflow-hidden">
              
              {/* Notif 1 */}
              <div className="bg-[#1a1a1c]/80 border border-[#2a2a2c]/50 rounded-[12px] p-2.5 flex flex-col gap-1 relative text-[10px] text-zinc-300">
                <div className="flex items-center justify-between text-[8px] text-zinc-500 font-mono">
                  <span className="text-[#ff9f43] font-semibold">@tech_influencer · 2m ago</span>
                  <span className="text-[#ff5500] font-bold">Active Thread</span>
                </div>
                <div className="text-[9px] text-zinc-400 truncate">SaaS analytics tools suggestions?</div>
              </div>

              {/* Notif 2 */}
              <div className="bg-[#1a1a1c]/80 border border-[#2a2a2c]/50 rounded-[12px] p-2.5 flex flex-col gap-1 relative text-[10px] text-zinc-300">
                <div className="flex items-center justify-between text-[8px] text-zinc-500 font-mono">
                  <span className="text-[#ff9f43] font-semibold">@indie_dev · 12s ago</span>
                  <span className="text-red-400 font-bold animate-pulse">New Signal</span>
                </div>
                <div className="text-[9px] text-zinc-400 truncate">Best invoicing tool for freelance devs?</div>
              </div>

            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
