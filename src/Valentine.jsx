import { useState, useMemo, useCallback, useRef } from "react";
import "./Valentine.css";

const noTexts = [
  "Ты серьезно?",
  "Серьезно-серьезно?",
  "Ну правда?",
  "А если я скажу плиз? 🥺",
  "Пожалуйста-пожалуйста?",
  "Я же старался...",
  "Не ломай мне сердце... 💔",
  "Ладно, я понял... или нет?",
  "Один разок да?",
  "Ну хоть подумай...",
];

const emojis6 = ["💖", "💗", "💕", "💘", "❤️", "🩷"];

function generateFallingHearts() {
  return Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 6,
    duration: 4 + Math.random() * 4,
    size: 12 + Math.random() * 16,
    emoji: emojis6[Math.floor(Math.random() * 6)],
  }));
}

const confettiColors = [
  "#ff69b4",
  "#ff1493",
  "#ff85c8",
  "#d63384",
  "#e91e63",
  "#f48fb1",
  "#ffd700",
  "#ff6b6b",
  "#ee82ee",
  "#ba55d3",
  "#ff4500",
  "#00bfff",
  "#7fff00",
  "#ff8c00",
  "#ffffff",
];

const confettiShapes = ["square", "rect", "circle"];

function generateConfetti() {
  return Array.from({ length: 80 }, (_, i) => {
    const angle = Math.random() * 360;
    const velocity = 300 + Math.random() * 600;
    const rad = (angle * Math.PI) / 180;
    const tx = Math.cos(rad) * velocity;
    const ty = Math.sin(rad) * velocity - 200;
    return {
      id: i,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      shape: confettiShapes[Math.floor(Math.random() * confettiShapes.length)],
      delay: Math.random() * 0.8,
      duration: 1.5 + Math.random() * 2,
      tx,
      ty,
      rotation: Math.random() * 720 - 360,
      size: 6 + Math.random() * 10,
    };
  });
}

function FallingHearts() {
  const hearts = useMemo(() => generateFallingHearts(), []);

  return (
    <div className="falling-hearts">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="pixel-heart-fall"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

function Confetti() {
  const pieces = useMemo(() => generateConfetti(), []);

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className={`confetti-piece confetti-${p.shape}`}
          style={{
            "--tx": `${p.tx}px`,
            "--ty": `${p.ty}px`,
            "--rot": `${p.rotation}deg`,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: p.shape === "rect" ? `${p.size * 2.5}px` : `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Valentine() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [showFirstText, setShowFirstText] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showFinalText, setShowFinalText] = useState(false);
  const audioRef = useRef(null);

  const yesFontSize = 16 + noCount * 5;
  const yesWidth = noCount > 0 ? `${Math.min(20 + noCount * 9, 95)}vw` : "auto";
  const yesHeight = noCount > 0 ? `${Math.min(8 + noCount * 9, 85)}vh` : "auto";
  const noScale = Math.max(1 - noCount * 0.05, 0.3);

  const shakeClass = noCount > 0 ? `shake-${Math.min(noCount, 10)}` : "";

  const handleNo = useCallback(() => {
    setNoCount((prev) => Math.min(prev + 1, noTexts.length - 1));
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
    setTimeout(() => {
      setShowFirstText(true);
    }, 500);
    setTimeout(() => {
      setShowFirstText(false);
      setShowCelebration(true);
      setShowFinalText(true);
      const audio = new Audio("/8ec4d8798fbdc41.mp3");
      audio.volume = 0.5;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }, 5000);
  }, []);

  const currentNoText = noTexts[Math.min(noCount, noTexts.length - 1)];
  const isHeartMode = noCount >= noTexts.length - 1;

  return (
    <div className="valentine-container">
      <FallingHearts />

      <div className="pixel-heart-top">💖</div>

      <h1 className="valentine-title">
        Любимая Поля,
        <br />
        ты будешь моей
        <br />
        валентинкой?
      </h1>

      <div className="buttons-container">
        <button
          className={`btn-yes ${shakeClass}`}
          onClick={handleYes}
          style={{
            fontSize: `${yesFontSize}px`,
            width: yesWidth,
            height: yesHeight,
          }}
        >
          💖 Да 💖
        </button>

        {isHeartMode ? (
          <button className="btn-no heart-mode" onClick={handleNo}>
            💔
          </button>
        ) : (
          <button
            className="btn-no"
            onClick={handleNo}
            style={{
              transform: `scale(${noScale})`,
            }}
          >
            {currentNoText}
          </button>
        )}
      </div>

      {accepted && (
        <>
          {showCelebration && <Confetti />}
          <div
            className={`modal-overlay ${showCelebration ? "with-celebration" : ""}`}
          >
            <div className="modal-content">
              {showFirstText && !showFinalText && (
                <p className="modal-text">
                  Секундочку… ты правда нажала «Да»? 😳
                </p>
              )}
              {showFinalText && (
                <div className="modal-text-final">
                  <p>Ого… это официально!</p>
                  <p>Теперь ты моя валентинка! 🎉❤️</p>
                  <p>(и уже не отвертишься 😏)</p>
                  <span className="big-heart">💖</span>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
