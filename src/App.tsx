import { useState, useEffect } from "react";
import "./App.css";

type Card = { en: string; zh: string; example: string };

const CARDS: Card[] = [
  { en: "achieve", zh: "達成、做到", example: "She finally achieved her dream." },
  { en: "appreciate", zh: "感激、欣賞", example: "I really appreciate your help." },
  { en: "challenge", zh: "挑戰", example: "Math is a challenge for me." },
  { en: "commit", zh: "承諾、致力於", example: "He committed to learning Japanese." },
  { en: "discover", zh: "發現", example: "We discovered a new café yesterday." },
  { en: "encourage", zh: "鼓勵", example: "My mom always encourages me." },
  { en: "essential", zh: "必要的、本質的", example: "Sleep is essential for health." },
  { en: "experience", zh: "經驗、體驗", example: "Travel gives you life experience." },
  { en: "explore", zh: "探索", example: "Let's explore the old town today." },
  { en: "frequent", zh: "頻繁的", example: "He is a frequent visitor here." },
  { en: "genuine", zh: "真誠的、真正的", example: "Her smile was genuine." },
  { en: "imagine", zh: "想像", example: "Can you imagine living on Mars?" },
  { en: "improve", zh: "改善", example: "I'm trying to improve my English." },
  { en: "include", zh: "包含", example: "The price includes shipping." },
  { en: "necessary", zh: "必要的", example: "Bring whatever is necessary." },
  { en: "obvious", zh: "明顯的", example: "It's obvious he likes her." },
  { en: "opportunity", zh: "機會", example: "This is a great opportunity." },
  { en: "particular", zh: "特定的、特別的", example: "Is there a particular reason?" },
  { en: "perspective", zh: "觀點、角度", example: "Try seeing it from her perspective." },
  { en: "practice", zh: "練習", example: "Practice makes perfect." },
  { en: "prefer", zh: "偏好", example: "I prefer tea to coffee." },
  { en: "progress", zh: "進步、進展", example: "She made great progress this month." },
  { en: "purpose", zh: "目的", example: "What's the purpose of this trip?" },
  { en: "realize", zh: "意識到、實現", example: "I just realized I forgot my keys." },
  { en: "recognize", zh: "認出、認可", example: "I didn't recognize you with glasses." },
  { en: "require", zh: "需要、要求", example: "This job requires patience." },
  { en: "respond", zh: "回應", example: "Please respond by Friday." },
  { en: "satisfied", zh: "滿意的", example: "I'm satisfied with the result." },
  { en: "specific", zh: "具體的", example: "Can you be more specific?" },
  { en: "strategy", zh: "策略", example: "We need a better strategy." },
];

type Status = "new" | "know" | "again";

export default function App() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [statuses, setStatuses] = useState<Status[]>(() =>
    Array(CARDS.length).fill("new")
  );
  const [order, setOrder] = useState<number[]>(() => CARDS.map((_, i) => i));

  useEffect(() => {
    const saved = localStorage.getItem("flashcards-progress");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === CARDS.length) setStatuses(parsed);
      } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("flashcards-progress", JSON.stringify(statuses));
  }, [statuses]);

  const currentIdx = order[idx];
  const card = CARDS[currentIdx];
  const currentStatus = statuses[currentIdx];

  const knowCount = statuses.filter((s) => s === "know").length;
  const againCount = statuses.filter((s) => s === "again").length;
  const newCount = statuses.filter((s) => s === "new").length;

  function next() {
    setFlipped(false);
    setIdx((i) => (i + 1) % order.length);
  }
  function prev() {
    setFlipped(false);
    setIdx((i) => (i - 1 + order.length) % order.length);
  }
  function setStatus(s: Status) {
    const n = [...statuses];
    n[currentIdx] = s;
    setStatuses(n);
    setTimeout(() => {
      setFlipped(false);
      setIdx((i) => (i + 1) % order.length);
    }, 200);
  }
  function shuffle() {
    const sh = [...order];
    for (let i = sh.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sh[i], sh[j]] = [sh[j], sh[i]];
    }
    setOrder(sh);
    setIdx(0);
    setFlipped(false);
  }
  function reset() {
    if (confirm("確定重置所有進度?")) {
      setStatuses(Array(CARDS.length).fill("new"));
    }
  }

  return (
    <div className="page">
      <header className="top">
        <a href="https://ai-class-summer.vercel.app/portfolio" className="back">
          ← portfolio
        </a>
        <div className="badge">📚 STUDY DECK</div>
      </header>

      <main className="main">
        <div className="masthead">
          <p className="kicker">FLASHCARDS</p>
          <h1>單字背誦卡<span className="caveat">,daily 30</span></h1>
          <p className="sub">高中常用詞彙 · 翻卡複習 · 進度自動存</p>
        </div>

        {/* Stats row */}
        <div className="stats">
          <div className="stat stat-know"><span>✓</span> {knowCount} 會了</div>
          <div className="stat stat-again"><span>↻</span> {againCount} 再背</div>
          <div className="stat stat-new"><span>·</span> {newCount} 未學</div>
          <div className="stat-progress">{idx + 1} / {CARDS.length}</div>
        </div>

        {/* Flashcard */}
        <div className="card-wrap">
          <button
            onClick={() => setFlipped(f => !f)}
            className="card-btn"
            aria-label="翻卡"
            style={{ perspective: "1500px" }}
          >
            <div
              className="card-3d"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0)",
              }}
            >
              {/* Front */}
              <div className="face face-front">
                <div className="corner">EN</div>
                <h2 className="english">{card.en}</h2>
                <div className="flip-hint">↻ 點卡片翻面</div>
                {currentStatus !== "new" && (
                  <span className={`status-tag status-${currentStatus}`}>
                    {currentStatus === "know" ? "✓ 已會" : "↻ 再背"}
                  </span>
                )}
              </div>
              {/* Back */}
              <div className="face face-back">
                <div className="corner corner-back">中</div>
                <h2 className="chinese">{card.zh}</h2>
                <p className="example">&ldquo;{card.example}&rdquo;</p>
              </div>
            </div>
          </button>
        </div>

        {/* Actions */}
        <div className="actions">
          <button onClick={prev} className="nav-btn" aria-label="上一張">←</button>
          <button onClick={() => setStatus("again")} className="vote-btn vote-again">
            ✕ 再背
          </button>
          <button onClick={() => setStatus("know")} className="vote-btn vote-know">
            ✓ 我會了
          </button>
          <button onClick={next} className="nav-btn" aria-label="下一張">→</button>
        </div>

        <div className="tools">
          <button onClick={shuffle} className="tool-btn">⤬ 打亂順序</button>
          <button onClick={reset} className="tool-btn tool-warn">↻ 重置進度</button>
        </div>
      </main>

      <footer className="foot">
        <p className="hand">這個是 AI 做的・你的孩子上完 4 週課,也能做出自己的版本</p>
        <a href="https://ai-class-summer.vercel.app/#register" className="cta">
          看看 AI 造物營 →
        </a>
      </footer>
    </div>
  );
}
