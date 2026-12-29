'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  User,
  Bot,
  Loader2,
  Trash2,
  ChevronDown,
  Zap,
  Cpu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// ── Types ─────────────────────────────────────────────────────────────────────

type Message = {
  role: 'user' | 'bot';
  content: string;
  id: number;
};

// Google AI API expects 'user' | 'model' roles
type ChatTurn = {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
};

// ── Constants ─────────────────────────────────────────────────────────────────

const QUICK_PROMPTS = [
  'Tell me about Thanuka',
  'Show projects',
  'Is LangChain used?',
  'Book a call?',
];

const RAG_STEPS = [
  '🔍 Retrieving knowledge chunks...',
  '🧠 Grounding context with Gemma...',
  '⚡ Synthesizing response...',
];

const WELCOME_MESSAGE =
  "Hello! I'm **AI Inquisitor** — Thanuka's personal portfolio assistant, powered by **Gemini** with RAG context grounding.\n\nAsk me anything about his work:\n• \"Tell me about Thanuka Ellepola\"\n• \"What projects has he built?\"\n• \"Is LangChain used in his stack?\"\n• \"How can I hire him?\"";

// ── Local RAG: returns a confident answer or null (triggers API escalation) ──
// COVERAGE: intro · all 6 named projects · Yes/No · skills · experience · education · contact
function localRAG(userMsg: string): string | null {
  const q = userMsg.toLowerCase().trim();

  // ── General intro / "who is" / "tell me about" ───────────────────────────
  const isIntro =
    /tell me about (thanuka|him|yourself)|who is thanuka|introduce (thanuka|yourself)|what does he do|who are you|about thanuka/i.test(q);

  if (isIntro) {
    return (
      "**Thanuka Ellepola** is a Data Scientist & AI Architect based in **Colombo, Sri Lanka**.\n\n" +
      "He is currently a **Data Scientist at the Central Bank of Sri Lanka**, working on macroeconomic forecasting and financial sector analytics, and the **Founder & Principal AI Architect of Veyra Labs** — a software and AI engineering studio. Previously he was Assistant Manager - Operations at Collective RCM (2019–Aug 2026), leading enterprise digital transformation in healthcare revenue cycle management.\n\n" +
      "His expertise spans:\n" +
      "• **Autonomous AI Agents** — multi-pod architectures (CEO/Eng/ML pods)\n" +
      "• **RAG Pipelines** — LangChain + FAISS vector search\n" +
      "• **Generative AI** — Gemini 3.1 (Pro/Flash/Live API)\n" +
      "• **Full-Stack** — React, Next.js, FastAPI, Flask\n" +
      "• **Cloud** — Azure & GCP with Docker & CI/CD\n\n" +
      "He holds a Master of Business Analytics from the **University of Colombo** and has built 9+ flagship AI systems — from a predictive healthcare payment engine (R² > 0.90) to an autonomous job-application agent that reduces effort by 90%.\n\n" +
      "📧 **thanuka.ellepola@gmail.com** · 📞 **+94 77 670 5832**"
    );
  }

  // ── Named project deep-dive ───────────────────────────────────────────────
  if (q.includes('revops')) {
    return "**RevOps AI** is a B2B SaaS platform Thanuka architected with an **Autonomous Agent Architecture** — three specialized pods (CEO, Engineering, ML) that autonomously audit healthcare data.\n\nIt's built on **FastAPI + React**, deployed on **GCP with Docker**, and uses Scikit-learn models for operational bottleneck detection.";
  }
  if (q.includes('job hunter') || q.includes('ai job')) {
    return "**AI Job Hunter** is Thanuka's flagship agentic pipeline — it discovers roles, personalises applications with a **LangChain + FAISS RAG engine**, then auto-fills and submits via **Playwright**, reducing manual effort by **90%**.\n\nBuilt with Gemini 3.1 Flash for fast reasoning and Python throughout.";
  }
  if (q.includes('careerforge')) {
    return "**CareerForge AI 3.0** is Thanuka's multi-agent career OS featuring **low-latency voice AI** via the Gemini 3.1 Live API and real-time **Google Search Grounding**.\n\nIt's built on **React 19** with Web Audio API integration for seamless voice interaction.";
  }
  if (q.includes('reviewradar') || q.includes('review radar')) {
    return "**ReviewRadar AI** is an end-to-end Yelp review intelligence platform (PostgreSQL ETL + VADER features + ensemble ML).\n\nPublished metrics from `model_metrics.json`: **enhanced_sentiment_ensemble_v4** reaches **accuracy 0.9106**, **F1 0.9341**, **ROC-AUC 0.9687** — vs ~0.84 accuracy on the v3.4/v3.5 pipelines.\n\n🔗 github.com/Thanuka9/reviewradar_ai";
  }
  if (q.includes('monday') && (q.includes('audit') || q.includes('graphql') || q.includes('board'))) {
    return "**Monday.com Data Auditor** is a local **Streamlit** tool that scans Monday boards via the **GraphQL API** with cursor pagination, flags missing Files/Notes cells, and exports CSV reports with deep links to each task.\n\n🔗 github.com/Thanuka9/Monday";
  }
  if (q.includes('trainiq') || q.includes('train iq') || q.includes('collective intranet') || q.includes('intranet')) {
    return "**TrainIQ** is a multi-tenant corporate learning platform (SaaS LMS) Thanuka architected — courses, timed exams, tasks, and certificates with strict per-tenant data isolation.\n\nHighlights: **local AI via Ollama** (LearnIQ tutoring, AnalyticsIQ insights, ProctorIQ trust scoring, CreatorIQ course generation), **Stripe** subscription billing, and a CEO operations console — built with **Flask + PostgreSQL + MongoDB GridFS + Redis**, shipped with Docker, Prometheus/Grafana observability, and 350+ automated tests.";
  }
  if (q.includes('veyra')) {
    return "**Veyra Labs** is the software and AI engineering studio Thanuka founded — it ships production AI systems, data platforms, and conversion-focused web products.\n\nHe owns the full delivery lifecycle across every engagement, and built the studio platform on **Next.js 16 App Router, TypeScript, Tailwind CSS v4, and Framer Motion**, including an interactive estimate wizard with server-tracked quote IDs on **Neon Postgres**, client-side PDF generation, and transactional email.\n\n🔗 **veyra-labs.vercel.app**";
  }
  if (q.includes('kapruka')) {
    return "**Kapruka Flow AI** is Thanuka's entry to the **Kapruka Agent Challenge 2026**, where he was recognised as a Builder among 700+ Sri Lankan developers.\n\nIt converts natural language intent in **English, Sinhala, or Tanglish** into four budget-aware cart plans — Ideal, Cheaper, Premium, and Fast — then completes a real guest checkout through the live **Kapruka MCP**. A four-agent pipeline runs inside a single shared MCP session, and every tool call is streamed to a transparent activity feed.\n\nBuilt with **FastAPI + Next.js**, deployed on Vercel.";
  }
  if (q.includes('sustainable vision') || q.includes('emission') || q.includes('carbon')) {
    return "**Sustainable Vision** is a multitask deep learning model built on a custom **ResNet-50** backbone with three heads: Places365 scene classification, binary attribute prediction, and five-class carbon emission estimation (very_low → very_high).\n\nThe emission head was fine-tuned on the Intel Image Classification dataset for deployment accuracy.";
  }
  if (q.includes('central bank') || q.includes('cbsl') || q.includes('macroeconomic')) {
    return "Thanuka is a **Data Scientist at the Central Bank of Sri Lanka** (since Aug 2026).\n\nThe work is confidential, so only the general disciplines can be shared:\n• **Macroeconomic modelling** and time-series forecasting methodology\n• **Statistical rigour** — stationarity checks, residual diagnostics, and honest out-of-sample evaluation\n• **Financial sector analytics** and reproducible data pipelines\n• **Research communication** for a policy audience\n\nNo project data, figures, or outputs from this role are published anywhere on this site.";
  }
  if (q.includes('healthcare') && (q.includes('predict') || q.includes('forecast') || q.includes('payment'))) {
    return "Thanuka's **Predictive Analytics for Healthcare Payment Forecasting** achieved **R² > 0.90** using an ML framework combining **Random Forest and Neural Networks** for financial prioritization in Revenue Cycle Management.\n\nBuilt with Scikit-learn, Pandas, and advanced statistical modelling.";
  }

  // ── Yes/No detection ──────────────────────────────────────────────────────
  const isYesNoQuestion = /^(is|does|can|has|did|do|are|will|was)\b/.test(q);

  if (isYesNoQuestion) {
    if (q.includes('langchain') || q.includes('rag') || q.includes('faiss') || q.includes('vector'))
      return "Yes. Thanuka uses **LangChain + FAISS** for production RAG pipelines, most notably in AI Job Hunter (90% application time reduction) and RevOps AI's agentic auditing engine.";
    if (q.includes('python'))
      return "Yes. Python is one of Thanuka's core languages — used across ML pipelines (Scikit-learn, XGBoost), FastAPI backends, and LangChain orchestration.";
    if (q.includes('healthcare') || q.includes('rcm'))
      return "Yes. Thanuka spent seven years in healthcare RCM at **Collective RCM** (2019–Aug 2026, most recently as Assistant Manager - Operations) and has built multiple healthcare AI systems including a predictive payment forecasting model with R² > 0.90.";
    if (q.includes('available') || q.includes('hire') || q.includes('consult'))
      return "Yes. Thanuka is accepting new consulting projects. Reach him at **thanuka.ellepola@gmail.com** or **+94 77 670 5832** — he responds within 24 hours.";
    if (q.includes('gemini') || q.includes('google ai'))
      return "Yes. Thanuka builds with **Gemini 3.1 (Pro/Flash/Live API)** for reasoning, voice AI, and real-time grounding — as seen in CareerForge AI 3.0.";
    if (q.includes('azure') || q.includes('cloud') || q.includes('gcp'))
      return "Yes. Thanuka has deployed production workloads on both **Azure** and **GCP**, including CI/CD pipelines, Docker containers, and database hosting.";
    if (q.includes('next') || q.includes('react'))
      return "Yes. Thanuka builds with **React and Next.js** for full-stack applications — including this portfolio and CareerForge AI 3.0.";
    if (q.includes('docker') || q.includes('container'))
      return "Yes. Thanuka uses **Docker** for containerised deployments on GCP and Azure, with automated CI/CD via GitHub Actions.";
    if (q.includes('master') || q.includes('mba') || q.includes('degree'))
      return "Yes. Thanuka holds a **Master of Business Analytics** from the University of Colombo (2022–2025) focused on predictive analytics, ML, and business intelligence.";
    // Yes/No asked but no specific keyword matched → let API handle it
    return null;
  }

  // ── Skills / tech stack ───────────────────────────────────────────────────
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('framework'))
    return "Thanuka's core tech stack:\n\n**AI/ML:** Gemini 3.1, LangChain, FAISS, Scikit-learn, XGBoost, Neural Networks\n**Backend:** FastAPI, Flask, Python\n**Frontend:** React 19, Next.js\n**Cloud:** Azure, GCP, Docker, CI/CD\n**Databases:** PostgreSQL, MongoDB, Redis\n**Tooling:** Playwright, FAISS, spaCy, VADER";

  // ── Experience ────────────────────────────────────────────────────────────
  if (q.includes('experience') || q.includes('career') || q.includes('job') || q.includes('work'))
    return "Thanuka's professional arc:\n\n1. **Data Scientist @ Central Bank of Sri Lanka** (Aug 2026–Present) — macroeconomic modelling, forecasting, and financial sector risk analytics\n2. **Founder & Principal AI Architect @ Veyra Labs** (2026–Present) — a software and AI engineering studio shipping production AI systems and data platforms\n3. **Assistant Manager - Operations @ Collective RCM** (2019–Aug 2026) — enterprise AI & digital transformation in healthcare RCM\n4. **Independent AI Developer** (Ongoing) — advanced RAG systems, autonomous agents, and scientific research\n\nTotal: 7+ years spanning operations leadership and end-to-end AI systems delivery.";

  // ── Education ─────────────────────────────────────────────────────────────
  if (q.includes('education') || q.includes('study') || q.includes('university') || q.includes('degree'))
    return "Thanuka's educational background:\n\n🎓 **MSc (Business Analytics)** — University of Colombo (2022–2025)\n🎓 **BSc Computer Systems & Networking** — Greenwich University (2019–2021)\n🎓 **Advanced Diploma in Telecommunication Systems & Digital Networking** — City & Guilds (2017–2018)\n\nFocus: Predictive analytics, ML, network architecture, and software engineering.";

  // ── Certifications ────────────────────────────────────────────────────────
  if (q.includes('certification') || q.includes('certificate') || q.includes('credential'))
    return "Thanuka's professional certifications:\n\n🏅 **Kapruka Agent Challenge 2026 — Builder** (Kapruka Holdings PLC, July 2026) — awarded for building and submitting a live AI shopping agent on the Kapruka MCP alongside 700+ Sri Lankan developers\n🏅 **Google Data Analytics Professional Certificate** (Google / Coursera, 2026)\n🏅 **Game Theory** (Stanford University / Coursera, 2026)\n🏅 **CCNA — Cisco Certified Network Associate** (Cisco, 2023)";

  // ── Projects overview ─────────────────────────────────────────────────────
  if (q.includes('project') || q.includes('portfolio') || q.includes('built'))
    return "Thanuka has built **9 flagship projects**:\n\n1. **AI Job Hunter** — 90% effort reduction via RAG\n2. **Predictive Healthcare Analytics** — R² > 0.90\n3. **RevOps AI** — Multi-agent B2B SaaS\n4. **TrainIQ** — Multi-tenant SaaS learning platform\n5. **CareerForge AI 3.0** — Voice AI + Search Grounding\n6. **ReviewRadar AI** — 7M+ review sentiment engine\n7. **Kapruka Flow AI** — Multilingual agentic commerce on the Kapruka MCP\n8. **Sustainable Vision** — Multitask ResNet-50 for scene & carbon emission estimation\n9. **Veyra Labs** — His own AI engineering studio\n\nWhich would you like to explore?";

  // ── Contact ───────────────────────────────────────────────────────────────
  if (q.includes('book') || q.includes('call') || q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('reach'))
    return "Ready to connect?\n\n📧 **Email:** thanuka.ellepola@gmail.com\n📞 **Phone:** +94 77 670 5832\n🔗 **LinkedIn:** linkedin.com/in/thanuka-ellepola-a559b01aa\n🐙 **GitHub:** github.com/Thanuka9\n\nHe responds within 24 hours.";

  // ── No confident local match → escalate to API ───────────────────────────
  return null;
}

// ── Main Component ────────────────────────────────────────────────────────────

export function AIChatbox({ initialOpen = false }: { initialOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [ragStatus, setRagStatus] = useState<string | null>(null);
  // 'rag' = answered locally, 'api' = answered by Gemini, 'api-error' = API failed
  const [sourceLabel, setSourceLabel] = useState<'RAG' | 'Gemini' | 'RAG·Offline'>('RAG');
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const msgCounterRef = useRef(1000);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Conversation history for multi-turn context
  const chatHistoryRef = useRef<ChatTurn[]>([]);

  const nextId = () => {
    msgCounterRef.current += 1;
    return msgCounterRef.current;
  };

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('ai_inquisitor_v3_history');
    if (savedHistory) {
      try {
        const { messages: savedMsgs, apiHistory } = JSON.parse(savedHistory);
        setMessages(savedMsgs);
        chatHistoryRef.current = apiHistory || [];
      } catch {
        initWelcome();
      }
    } else {
      initWelcome();
    }
  }, []);

  function initWelcome() {
    setMessages([{ role: 'bot', id: 1, content: WELCOME_MESSAGE }]);
    chatHistoryRef.current = [];
  }

  // Save history + scroll
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(
          'ai_inquisitor_v3_history',
          JSON.stringify({
            messages: messages.slice(-30),
            apiHistory: chatHistoryRef.current.slice(-20),
          })
        );
      } catch { /* quota exceeded — ignore */ }
    }
    scrollToBottom();
  }, [messages, isTyping, ragStatus]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 80);
  };

  // Stream words for typing effect
  const streamWords = useCallback(async (text: string, botId: number) => {
    const words = text.split(' ');
    let accumulated = '';
    for (let i = 0; i < words.length; i++) {
      accumulated += (i === 0 ? '' : ' ') + words[i];
      const snap = accumulated;
      setMessages(prev => prev.map(m => m.id === botId ? { ...m, content: snap } : m));
      await new Promise(r => setTimeout(r, 16 + Math.random() * 10));
    }
  }, []);

  const handleSend = useCallback(async (overrideInput?: string) => {
    const userMsg = (overrideInput ?? input).trim();
    if (!userMsg || userMsg.length > 600 || isTyping) return;

    const userId = nextId();
    const botId = nextId();

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg, id: userId }]);
    setIsTyping(true);

    // ── STEP 1: Try local RAG first (no API cost) ────────────────────────────
    setRagStatus('🔍 Searching knowledge base...');
    await new Promise(r => setTimeout(r, 300));
    const localAnswer = localRAG(userMsg);

    if (localAnswer !== null) {
      // ✅ Local RAG answered confidently — skip API entirely
      setRagStatus('⚡ Retrieved from knowledge base');
      await new Promise(r => setTimeout(r, 250));
      setRagStatus(null);
      setSourceLabel('RAG');
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'bot', content: '', id: botId }]);
      await streamWords(localAnswer, botId);
      return;
    }

    // ── STEP 2: Local RAG couldn't answer → escalate to Gemini API ──────────
    setRagStatus('🧠 Escalating to Gemini AI...');
    await new Promise(r => setTimeout(r, 350));
    setRagStatus('⚡ Synthesizing response...');
    await new Promise(r => setTimeout(r, 350));
    setRagStatus(null);

    // Add user turn to API chat history
    chatHistoryRef.current = [
      ...chatHistoryRef.current,
      { role: 'user', parts: [{ text: userMsg }] },
    ];

    let responseText = '';

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistoryRef.current.slice(-21) }),
      });

      if (!res.ok) throw new Error(`API ${res.status}`);

      const data = await res.json() as { text?: string; error?: string };
      if (data.error) throw new Error(data.error);

      responseText = data.text ?? '';
      setSourceLabel('Gemini');

      // Store model response in history for multi-turn context
      chatHistoryRef.current = [
        ...chatHistoryRef.current,
        { role: 'model', parts: [{ text: responseText }] },
      ];
    } catch (err) {
      console.warn('[Chat] API failed, best-effort local response:', err);
      // API failed — give the best possible local response
      responseText =
        "I couldn't reach the AI engine for that query. Try rephrasing, or ask:\n" +
        "• **\"Tell me about Thanuka Ellepola\"**\n" +
        "• **\"Show me his projects\"**\n" +
        "• **\"Is LangChain used?\"** (Yes/No questions work offline)";
      setSourceLabel('RAG·Offline');
      // Remove the user turn — don't persist failed API turns
      chatHistoryRef.current = chatHistoryRef.current.slice(0, -1);
    }

    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'bot', content: '', id: botId }]);
    await streamWords(responseText, botId);
  }, [input, isTyping, streamWords]);

  const clearHistory = () => {
    localStorage.removeItem('ai_inquisitor_v3_history');
    chatHistoryRef.current = [];
    setMessages([{ role: 'bot', id: Date.now(), content: "History cleared. Ask me anything about Thanuka — most answers come straight from the **local knowledge base** (no API cost)." }]);
  };

  // Render markdown (bold + newlines + bullet points)
  const renderContent = (text: string) => {
    return text.split('\n').map((line, lineIdx) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={lineIdx}>
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="font-black text-foreground">{part.slice(2, -2)}</strong>;
            }
            return <span key={i}>{part}</span>;
          })}
          {lineIdx < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {/* FAB Button */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 0.5, stiffness: 200 }}
          className="relative flex items-center gap-3"
        >
          {/* "Ask AI" label pill */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="label"
                initial={{ opacity: 0, x: 12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.9 }}
                transition={{ delay: 1.2, duration: 0.3 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-xl border border-primary/20 shadow-lg text-xs font-black tracking-wide text-primary whitespace-nowrap"
              >
                <Sparkles size={10} className="text-primary" />
                Ask AI
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Button
              onClick={() => setIsOpen(o => !o)}
              size="icon"
              aria-label="Toggle AI Assistant"
              className={cn(
                "w-16 h-16 rounded-full shadow-2xl transition-colors duration-300",
                isOpen
                  ? "bg-secondary/80 text-foreground backdrop-blur-xl border border-border/50"
                  : "bg-primary text-primary-foreground shadow-primary/30"
              )}
            >
              <AnimatePresence mode="wait">
                {isOpen
                  ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={22} /></motion.div>
                  : <motion.div key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><MessageSquare size={22} /></motion.div>
                }
              </AnimatePresence>
            </Button>

            {/* Pulse badge */}
            {!isOpen && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed bottom-28 right-4 sm:right-8 w-[min(420px,calc(100vw-2rem))] h-[min(600px,calc(100dvh-8rem))] bg-background/98 backdrop-blur-3xl border border-primary/15 rounded-[2rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)] z-[100] flex flex-col overflow-hidden"
            style={{ boxShadow: '0 0 0 1px hsl(var(--primary)/0.08), 0 32px 64px -12px rgba(0,0,0,0.5)' }}
          >
            {/* Header */}
            <div className="p-5 border-b border-border/40 bg-gradient-to-r from-primary/8 to-transparent flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30">
                    <Sparkles size={18} />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-background" />
                </div>
                <div>
                  <h3 className="font-black text-sm tracking-tight">AI Inquisitor</h3>
                  <div className="flex items-center gap-1.5">
                    <Cpu size={9} className="text-primary" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                      {sourceLabel === 'Gemini' ? 'Gemini AI' : sourceLabel === 'RAG·Offline' ? 'RAG · Offline' : 'Local RAG'} · v3.0
                    </p>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={clearHistory} className="w-8 h-8 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-all" title="Clear History">
                <Trash2 size={14} />
              </Button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex-grow overflow-y-auto p-5 space-y-4 scroll-smooth"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'hsl(var(--primary)/0.2) transparent' }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn('flex gap-2.5', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
                >
                  <div className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                    msg.role === 'user'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  )}>
                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                  </div>
                  <div className={cn(
                    'px-4 py-3 rounded-2xl max-w-[82%] text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-sm font-medium'
                      : 'bg-secondary/40 border border-border/40 rounded-tl-sm text-foreground/90'
                  )}>
                    {renderContent(msg.content)}
                  </div>
                </motion.div>
              ))}

              {/* RAG thinking indicator */}
              {isTyping && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-md shadow-primary/20">
                    <Bot size={12} />
                  </div>
                  <div className="bg-secondary/40 border border-border/40 px-4 py-3 rounded-2xl rounded-tl-sm flex flex-col gap-2 min-w-[180px]">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-primary">
                      <Loader2 size={10} className="animate-spin" />
                      {ragStatus || 'Processing...'}
                    </div>
                    <div className="flex gap-1 px-0.5">
                      <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Scroll to bottom button */}
            <AnimatePresence>
              {showScrollBtn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={scrollToBottom}
                  className="absolute bottom-[130px] right-6 w-8 h-8 bg-primary/80 text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:bg-primary transition-all z-10"
                >
                  <ChevronDown size={16} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Quick Prompts */}
            <div className="px-5 pb-1 flex gap-2 overflow-x-auto shrink-0 hide-scrollbar">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  disabled={isTyping}
                  className="shrink-0 text-[10px] font-bold px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all disabled:opacity-40 whitespace-nowrap"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 pt-2 border-t border-border/40 bg-secondary/10 shrink-0">
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Ask anything — Yes/No questions too..."
                  maxLength={600}
                  disabled={isTyping}
                  className="w-full bg-background/70 border border-border/50 rounded-xl py-3 pl-4 pr-12 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary/60 transition-all placeholder:text-muted-foreground/40 disabled:opacity-60"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary hover:bg-primary/15 disabled:opacity-30 rounded-lg transition-all"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="text-[9px] text-muted-foreground/30 mt-2 text-center font-bold uppercase tracking-widest">
                RAG-First · {sourceLabel === 'Gemini' ? 'Gemini API (complex query)' : sourceLabel === 'RAG·Offline' ? 'Offline Mode' : 'Local Knowledge Base ⚡ Free'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
