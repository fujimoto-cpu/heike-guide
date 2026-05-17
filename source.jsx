import { useState, useEffect, useRef } from "react";

const ACCENT_COLORS = {
  gold: "#f5c842",
  red: "#ef4444",
  indigo: "#818cf8",
  cyan: "#22d3ee",
  violet: "#a78bfa",
  blue: "#93c5fd",
  rose: "#fb7185",
  emerald: "#34d399",
};

const slides = [
  {
    id: 0,
    tag: "PROLOGUE",
    emoji: "⛩️",
    title: "これを知ってるだけで\n涙腺が3倍やばくなる",
    subtitle: "平家物語・超入門",
    accent: ACCENT_COLORS.gold,
    bg: ["#1a0a00", "#2d1000", "#1a0500"],
    content: `今から約840年前、日本で起きた「滅びゆく一族の物語」。\n\n権力の頂点に立った平家が、わずか5年で完全に消えていく——\n\nその最後の瞬間を描いたのが、明日見る舞台。`,
    funFact: {
      icon: "📖",
      title: "平家物語って何？",
      text: "13世紀に書かれた日本最古の戦争文学。「諸行無常（すべては移ろう）」がテーマ。日本版ロミオとジュリエット×ゲーム・オブ・スローンズみたいな話。",
    },
    quote: "祇園精舎の鐘の声、諸行無常の響きあり",
    quoteNote: "平家物語の書き出し。「全ては移ろう」という宣言で始まる。",
  },
  {
    id: 1,
    tag: "CHAPTER 1",
    emoji: "👑",
    title: "平家ってどんな一族？",
    subtitle: "～日本史上最速の成り上がり～",
    accent: ACCENT_COLORS.gold,
    bg: ["#1c1400", "#2a1f00", "#1a1000"],
    content: `平家のドン・平清盛（1118-1181）は、武士として初めて太政大臣（だいじょうだいじん）になった人。\n\n簡単に言うと「武士なのに政治トップに君臨した史上初の人間」。\n\nさらに娘を天皇に嫁がせて、その子（孫）が天皇になった。つまり天皇のおじいちゃん。`,
    funFact: {
      icon: "💰",
      title: "平家のお金の稼ぎ方",
      text: "清盛は「日宋貿易」で大儲け。中国（宋）と貿易して、陶磁器・薬・香料を輸入。現代で言うと輸入ビジネスで財閥作った感じ。だからお金も軍隊も持てた。",
    },
    quote: "「平家にあらずんば人にあらず」",
    quoteNote: "平家の側近・時忠の言葉。「平家じゃない人は人間じゃない」という超絶マウント発言。これが後の崩壊フラグ。",
    timeline: [
      { year: "1156年", event: "保元の乱で勝利。ライバル・源氏を蹴落とす" },
      { year: "1167年", event: "太政大臣に就任。武士初の政治トップ" },
      { year: "1178年", event: "娘・徳子の子・安徳天皇が誕生（生後1ヶ月で皇太子に）" },
      { year: "1180年", event: "安徳天皇が即位（数え3歳・満1歳9ヶ月）。清盛の孫が天皇に" },
    ],
  },
  {
    id: 2,
    tag: "CHAPTER 2",
    emoji: "🔥",
    title: "なぜ滅んだの？",
    subtitle: "～イキりすぎた代償～",
    accent: ACCENT_COLORS.red,
    bg: ["#1a0000", "#2d0500", "#1a0000"],
    content: `原因は単純。「調子に乗りすぎた」。\n\n平家が権力を独占したせいで、全国の武士・お寺・貴族みんなが不満爆発。\n\n1180年、後白河法皇の皇子・以仁王（もちひとおう）が「平家を倒せ！」と全国に檄文を送った。これがスイッチ。`,
    funFact: {
      icon: "😂",
      title: "富士川の戦い（1180年）の笑えない話",
      text: "平家の大軍vs源頼朝軍。夜、水鳥が一斉に飛び立った羽音を聞いた平家軍が「敵の夜襲だ！」とパニックになって総崩れ。戦わずして逃げた。史実。",
    },
    quote: "水鳥の羽音にビビって全軍崩壊😂",
    quoteNote: "史上最も情けない敗因。でもこれ以降、平家は負け続ける。",
    enemies: [
      { name: "源頼朝", icon: "🏯", desc: "鎌倉でデスクワーク司令塔。後の初代征夷大将軍。" },
      { name: "源義仲", icon: "🐎", desc: "木曽の山育ち、荒くれ武将。京都を制圧して平家を追い出す。" },
      { name: "源義経", icon: "⚡", desc: "頼朝の弟。現場で大暴れする天才戦術家。平家最大の天敵。" },
    ],
  },
  {
    id: 3,
    tag: "CHAPTER 3",
    emoji: "🌧️",
    title: "都落ち〜流浪の旅",
    subtitle: "～「滅ぶってわかってる」旅の始まり～",
    accent: ACCENT_COLORS.indigo,
    bg: ["#05050f", "#0d0d2a", "#050510"],
    content: `1181年、清盛が熱病で死去。「頼朝の首を墓前に持ってこい」が遺言だったけど、実現しなかった。\n\n一族のカリスマが消えて求心力ダウン。\n\n1183年、木曽義仲に京都を攻められ、平家は数え6歳の安徳天皇と「三種の神器（天皇の証のアイテム3点セット）」を抱えて西へ逃走。これが「都落ち」。`,
    funFact: {
      icon: "👶",
      title: "安徳天皇って？",
      text: "清盛の孫。1178年生まれ、1180年に数え3歳（満1歳）で即位。都落ち（1183年）は数え6歳。壇ノ浦（1185年）は数え8歳（満6歳）。幼すぎる天皇が平家と共に流浪した。この子の存在がこの物語一番の「切なさ」の核心。",
    },
    quote: "「滅ぶとわかってる旅」に出た",
    quoteNote: "ここから舞台の本編が始まる。知盛・明子・一族が体験した流浪の日々。",
    timeline: [
      { year: "1181年", event: "清盛、熱病で死去。平家のカリスマ消滅" },
      { year: "1183年", event: "都落ち。安徳天皇を連れて西国へ逃走" },
      { year: "1184年", event: "一ノ谷の戦い。義経の奇襲で大敗" },
      { year: "1185年2月", event: "屋島の戦い。那須与一の扇の的（有名な場面）" },
    ],
  },
  {
    id: 4,
    tag: "CHAPTER 4",
    emoji: "⚔️",
    title: "一ノ谷・屋島の戦い",
    subtitle: "～義経の天才的すぎる戦術～",
    accent: ACCENT_COLORS.cyan,
    bg: ["#001a1a", "#002a2a", "#001515"],
    content: `義経は「普通こんなことしない」という奇襲が得意。\n\n一ノ谷（1184年）：断崖絶壁を馬で駆け下りる「鵯越え逆落とし（ひよどりごえ）」で平家の背後を急襲。\n\n屋島（1185年）：嵐の中を少数で海を渡り、平家が油断してた場所を奇襲。`,
    funFact: {
      icon: "🏹",
      title: "那須与一の扇の的（超有名シーン）",
      text: "屋島の戦いで、平家の船が沖に出て竿の先に扇を立てた。「これを射てみろ」という挑発。源氏の弓使い・那須与一が見事に一矢で命中。両軍から拍手が起きた。戦場のカリスマ的瞬間。",
    },
    quote: "「まさかそこから来るか」の連続",
    quoteNote: "義経の戦術は当時の常識を完全に無視。平家はその都度対応できずに追い詰められていく。",
    battles: [
      { name: "一ノ谷", year: "1184/2", result: "義経が崖から奇襲→平家壊滅。平敦盛（16歳）が討たれた名場面も。" },
      { name: "屋島", year: "1185/2", result: "那須与一の扇の的。平家は海上に追いやられる。" },
      { name: "壇ノ浦", year: "1185/3", result: "最終決戦。↓次のスライドで詳しく" },
    ],
  },
  {
    id: 5,
    tag: "CHAPTER 5",
    emoji: "🌊",
    title: "壇ノ浦 最終決戦",
    subtitle: "～1185年3月24日、全てが終わった日～",
    accent: ACCENT_COLORS.blue,
    bg: ["#000d1a", "#00122a", "#000a15"],
    content: `場所：山口県・関門海峡（本州と九州の間の海）\n\n平家500艘 vs 源氏840艘。数でも負けてる。\n\n午前中は潮の流れが平家有利だったが、昼過ぎから逆転。源氏有利の潮に変わった瞬間、平家方の水軍（船乗り）が源氏に寝返った。裏切りが相次ぎ、崩壊。`,
    funFact: {
      icon: "🌀",
      title: "「潮流の逆転」って何？",
      text: "関門海峡は潮の流れが激しく変わる場所。漕ぎ手がいた時代、流れに乗れるかどうかは戦局に直結。平家は海を熟知していたが、その海が最後は味方しなかった。",
    },
    quote: "「見るべき程の事は見つ」",
    quoteNote: "知盛の最期の言葉（史実）。「もう見るべきものは全部見た」という意味。鎧に錨を巻きつけて海に入水した。",
    finalMoments: [
      { icon: "👴", text: "二位尼（清盛の妻）が安徳天皇（数え8歳・満6歳）を抱いて入水" },
      { icon: "⚔️", text: "知盛「見るべき程の事は見つ」→入水" },
      { icon: "🗡️", text: "教経は義経を追い詰めるも取り逃がし→海に飛び込む" },
      { icon: "👑", text: "三種の神器のうち草薙剣は海底へ（今も見つかっていない）" },
    ],
  },
  {
    id: 6,
    tag: "CAST",
    emoji: "🎭",
    title: "登場人物 完全ガイド",
    subtitle: "～キャラで覚えれば完璧～",
    accent: ACCENT_COLORS.violet,
    bg: ["#0d0014", "#150020", "#0a0010"],
    isCast: true,
    cast: [
      {
        name: "平知盛（とももり）",
        icon: "👨‍✈️",
        role: "主人公・清盛の四男",
        accent: "#a78bfa",
        desc: "文武両道の天才指揮官。冷静で頭が切れる。平家滅亡の最終局面を支え、覚悟を持って最後を迎えた人物。",
        point: "「諦めてないけど、もう終わりとわかってる」男。その矛盾が切ない。",
      },
      {
        name: "明子（あきこ）",
        icon: "🌸",
        role: "知盛の妻",
        accent: "#f9a8d4",
        desc: "史実では「治部卿局」と呼ばれた実在の女性。後の上皇（守貞親王）の乳母を務め、平家の記憶を後世に伝えた。",
        point: "「滅びを生き延びて語り継いだ女性」。物語の語り手的存在。",
      },
      {
        name: "平重衡（しげひら）",
        icon: "🕯️",
        role: "知盛の弟・繊細キャラ",
        accent: "#fcd34d",
        desc: "本来は戦を嫌う穏やかな人物。しかし史実では1180年に奈良の東大寺・興福寺を焼き討ちし、大仏まで溶かした大罪を犯している。",
        point: "繊細さと業（ごう）の深さの二面性。一ノ谷で捕虜になり、後に処刑。",
      },
      {
        name: "平教経（のりつね）",
        icon: "⚡",
        role: "最強武将・戦闘狂",
        accent: "#6ee7b7",
        desc: "平家随一の猛将。義経を船から船へと追い詰めた「八艘飛び（はっそうとび）」伝説の相手。最後まで戦い続けた。",
        point: "「戦って死ぬのが俺の生き様」。清々しいほどの武人。",
      },
      {
        name: "平宗盛（むねもり）",
        icon: "😰",
        role: "清盛の三男・総大将",
        accent: "#93c5fd",
        desc: "清盛の死後、一族のトップになってしまった人。優柔不断と評されがち。壇ノ浦後に捕らえられ処刑された。",
        point: "「望んでもいないリーダーになった人」の悲劇。実はいちばん人間くさい。",
      },
      {
        name: "安徳天皇",
        icon: "👶",
        role: "数え8歳の天皇",
        accent: "#fde68a",
        desc: "清盛の孫。1178年生まれ、数え3歳（満1歳）で即位、数え6歳で都落ち、数え8歳（満6歳）で壇ノ浦。何もわからないまま平家と流浪した幼い天皇。",
        point: "この子の存在が物語全体の「切なさの核心」。",
      },
    ],
    content: "",
    quote: "",
    quoteNote: "",
  },
  {
    id: 7,
    tag: "THEME",
    emoji: "🌙",
    title: "「蒼月」と「契り」の意味",
    subtitle: "～タイトルを読み解くと深みが増す～",
    accent: ACCENT_COLORS.blue,
    bg: ["#00050f", "#000a1a", "#000510"],
    isTheme: true,
    content: "",
    quote: "",
    quoteNote: "",
  },
  {
    id: 8,
    tag: "QUIZ TIME",
    emoji: "🧠",
    title: "理解度チェック！",
    subtitle: "～3問だけ。全問正解で観劇準備完了～",
    accent: ACCENT_COLORS.emerald,
    bg: ["#001a0a", "#002a10", "#001508"],
    isQuiz: true,
    content: "",
    quote: "",
    quoteNote: "",
  },
  {
    id: 9,
    tag: "READY！",
    emoji: "🥹",
    title: "観劇準備 完了！",
    subtitle: "～これだけ覚えていけばOK～",
    accent: ACCENT_COLORS.rose,
    bg: ["#1a0010", "#2a0018", "#150008"],
    isFinal: true,
    content: "",
    quote: "",
    quoteNote: "",
    checkList: [
      { icon: "🏃", text: "平家は「滅ぶとわかってる」状態で旅してる" },
      { icon: "👶", text: "安徳天皇はたった8歳の子ども" },
      { icon: "👨‍✈️", text: "知盛は「覚悟を持って最後まで戦う」人" },
      { icon: "👩", text: "明子は「滅びを見届け、語り継ぐ」女性" },
      { icon: "🌊", text: "壇ノ浦＝海の上での最終決戦" },
      { icon: "🔔", text: "テーマは「諸行無常」＝栄光は必ず終わる" },
      { icon: "🧻", text: "ハンカチ多めで持っていく（これ大事）" },
    ],
  },
];

const quizData = [
  {
    q: "平家のドン・清盛は何をして天下を取った？",
    options: ["剣術が最強だった", "朝廷との婚姻政策＋日宋貿易で財力と政治力を同時に持った", "農民の支持を得た", "当時の天皇を倒した"],
    correct: 1,
    explain: "政略結婚と貿易で「お金も権力も」を手に入れた。現代で言うと財閥の創業者みたいなイメージ。",
  },
  {
    q: "富士川の戦い（1180年）で平家が負けた理由は？",
    options: ["兵の数が少なかった", "武器が古かった", "水鳥の羽音にびっくりして崩壊した", "食料が尽きた"],
    correct: 2,
    explain: "マジで水鳥。史実。夜に水鳥が飛び立つ音を敵の夜襲と勘違いして全軍パニックに。笑えるけど笑えない話。",
  },
  {
    q: "壇ノ浦での知盛の最後の言葉は？",
    options: ["「平家に非ずんば人に非ず」", "「見るべき程の事は見つ」", "「我、天下を取るべし」", "「義経め、許さん」"],
    correct: 1,
    explain: "「見るべき程の事は見つ」＝「もう見るべきものは全部見た」。覚悟の言葉。鎧に錨を巻いて海へ入った。",
  },
];

function StarField() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.5 + 0.1,
    delay: Math.random() * 3,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s) => (
        <div key={s.id} className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`, top: `${s.y}%`,
            width: s.size, height: s.size,
            opacity: s.opacity,
            animation: `twinkle ${2 + s.delay}s ease-in-out infinite alternate`,
            animationDelay: `${s.delay}s`,
          }} />
      ))}
    </div>
  );
}

function WaveDecor({ color }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden pointer-events-none opacity-20">
      <svg viewBox="0 0 400 60" className="w-full h-full" preserveAspectRatio="none">
        <path d="M0,30 Q50,0 100,30 T200,30 T300,30 T400,30 L400,60 L0,60 Z" fill={color} />
        <path d="M0,40 Q50,15 100,40 T200,40 T300,40 T400,40 L400,60 L0,60 Z" fill={color} opacity="0.5" />
      </svg>
    </div>
  );
}

export default function HeikeAppV2() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [animating, setAnimating] = useState(false);
  const [quizState, setQuizState] = useState({ step: 0, answers: [], done: false });
  const [checked, setChecked] = useState([]);
  const slide = slides[current];

  const go = (dir) => {
    if (animating) return;
    const next = current + dir;
    if (next < 0 || next >= slides.length) return;
    setAnimating(true);
    setVisible(false);
    setTimeout(() => { setCurrent(next); setVisible(true); setAnimating(false); }, 280);
  };

  const jumpTo = (i) => {
    if (animating || i === current) return;
    setAnimating(true);
    setVisible(false);
    setTimeout(() => { setCurrent(i); setVisible(true); setAnimating(false); }, 280);
  };

  const answerQuiz = (i) => {
    if (quizState.answers[quizState.step] !== undefined) return;
    const newAnswers = [...quizState.answers];
    newAnswers[quizState.step] = i;
    const done = quizState.step === quizData.length - 1;
    setQuizState({ step: quizState.step, answers: newAnswers, done });
  };

  const nextQuiz = () => {
    if (quizState.step < quizData.length - 1) {
      setQuizState(s => ({ ...s, step: s.step + 1 }));
    }
  };

  const bgStyle = {
    background: `radial-gradient(ellipse at 20% 20%, ${slide.bg[0]}, transparent 60%),
                 radial-gradient(ellipse at 80% 80%, ${slide.bg[1]}, transparent 60%),
                 radial-gradient(ellipse at 50% 50%, ${slide.bg[2]}, transparent 80%),
                 #050510`,
  };

  const score = quizState.answers.filter((a, i) => a === quizData[i]?.correct).length;

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ ...bgStyle, fontFamily: "'Noto Serif JP', 'Georgia', serif" }}>
      <style>{`
        @keyframes twinkle { from { opacity: 0.1; transform: scale(0.8); } to { opacity: 0.6; transform: scale(1.2); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 8px 0px currentColor; } 50% { box-shadow: 0 0 20px 4px currentColor; } }
        .float-anim { animation: float 4s ease-in-out infinite; }
        .shimmer-text {
          background: linear-gradient(90deg, #fff 0%, var(--accent) 40%, #fff 60%, var(--accent) 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
      `}</style>

      <StarField />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-xs tracking-[0.2em] uppercase font-bold" style={{ color: slide.accent + "99" }}>
          平家終焉
        </span>
        <div className="flex gap-1.5 items-center">
          {slides.map((s, i) => (
            <button key={i} onClick={() => jumpTo(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 20 : 5,
                height: 5,
                background: i === current ? slide.accent : "rgba(255,255,255,0.2)",
              }} />
          ))}
        </div>
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{current + 1}/{slides.length}</span>
      </div>

      {/* Slide Content */}
      <div className={`relative z-10 flex-1 px-4 pb-4 flex flex-col transition-all duration-280 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="flex-1 rounded-3xl border overflow-hidden flex flex-col"
          style={{ borderColor: slide.accent + "25", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}>

          {/* Top band */}
          <div className="px-5 pt-5 pb-4" style={{ background: slide.accent + "10", borderBottom: `1px solid ${slide.accent}20` }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] tracking-[0.25em] font-bold px-3 py-1 rounded-full border"
                style={{ color: slide.accent, borderColor: slide.accent + "50", background: slide.accent + "15" }}>
                {slide.tag}
              </span>
              {slide.id >= 1 && slide.id <= 5 && (
                <span className="text-[10px] px-2 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}>
                  {["","1180年以前","1180年","1181-83年","1184年","1185年"][slide.id]}
                </span>
              )}
            </div>
            <div className="float-anim" style={{ display: "inline-block" }}>
              <span className="text-4xl">{slide.emoji}</span>
            </div>
            <h1 className="text-white text-xl font-bold leading-snug mt-2 whitespace-pre-line" style={{ "--accent": slide.accent }}>
              {slide.title}
            </h1>
            <p className="text-sm mt-1" style={{ color: slide.accent + "99" }}>{slide.subtitle}</p>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">

            {/* Standard content */}
            {slide.content && (
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.78)", whiteSpace: "pre-line" }}>
                {slide.content}
              </p>
            )}

            {/* Fun fact */}
            {slide.funFact && (
              <div className="rounded-2xl p-4 border" style={{ background: slide.accent + "0d", borderColor: slide.accent + "30" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{slide.funFact.icon}</span>
                  <span className="text-xs font-bold tracking-wide" style={{ color: slide.accent }}>
                    {slide.funFact.title}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                  {slide.funFact.text}
                </p>
              </div>
            )}

            {/* Quote */}
            {slide.quote && (
              <div className="rounded-xl px-4 py-3 border-l-4" style={{ borderColor: slide.accent, background: "rgba(255,255,255,0.03)" }}>
                <p className="font-bold text-base text-white">{slide.quote}</p>
                <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>{slide.quoteNote}</p>
              </div>
            )}

            {/* Timeline */}
            {slide.timeline && (
              <div className="flex flex-col gap-2">
                {slide.timeline.map((t, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: slide.accent }} />
                      {i < slide.timeline.length - 1 && <div className="w-px flex-1 mt-1" style={{ background: slide.accent + "30", minHeight: 16 }} />}
                    </div>
                    <div className="pb-2">
                      <span className="text-xs font-bold" style={{ color: slide.accent }}>{t.year}</span>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>{t.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Enemies */}
            {slide.enemies && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold tracking-wide" style={{ color: slide.accent }}>⚔️ 源氏の主要人物</p>
                {slide.enemies.map((e, i) => (
                  <div key={i} className="flex gap-3 rounded-xl p-3 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                    <span className="text-2xl">{e.icon}</span>
                    <div>
                      <p className="text-sm font-bold text-white">{e.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>{e.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Battles */}
            {slide.battles && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold tracking-wide" style={{ color: slide.accent }}>📍 4大決戦</p>
                {slide.battles.map((b, i) => (
                  <div key={i} className="rounded-xl p-3 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: slide.accent + "25" }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white text-sm">{b.name}の戦い</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: slide.accent + "20", color: slide.accent }}>{b.year}</span>
                    </div>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{b.result}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Final moments */}
            {slide.finalMoments && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold tracking-wide" style={{ color: slide.accent }}>壇ノ浦で起きたこと（史実）</p>
                {slide.finalMoments.map((m, i) => (
                  <div key={i} className="flex gap-3 items-start rounded-xl p-3 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                    <span className="text-lg shrink-0">{m.icon}</span>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{m.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Cast */}
            {slide.isCast && (
              <div className="flex flex-col gap-3">
                {slide.cast.map((c, i) => (
                  <div key={i} className="rounded-2xl p-4 border" style={{ background: c.accent + "08", borderColor: c.accent + "30" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{c.icon}</span>
                      <div>
                        <p className="font-bold text-white text-sm">{c.name}</p>
                        <p className="text-xs" style={{ color: c.accent }}>{c.role}</p>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-2" style={{ color: "rgba(255,255,255,0.65)" }}>{c.desc}</p>
                    <div className="rounded-lg px-3 py-2" style={{ background: c.accent + "15" }}>
                      <p className="text-xs font-bold" style={{ color: c.accent }}>👉 {c.point}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Theme */}
            {slide.isTheme && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { word: "蒼月", read: "そうげつ", meaning: "青く冴えた月。滅びゆく者たちを照らす、静かで美しい光のイメージ。" },
                    { word: "契り", read: "ちぎり", meaning: "絆・約束。夫婦の絆？一族の絆？守貞と乳母の絆？観てから確かめよう。" },
                  ].map((t, i) => (
                    <div key={i} className="rounded-2xl p-4 border" style={{ background: slide.accent + "0d", borderColor: slide.accent + "30" }}>
                      <p className="font-bold text-white text-xl">{t.word}</p>
                      <p className="text-xs mb-2" style={{ color: slide.accent + "80" }}>読み：{t.read}</p>
                      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{t.meaning}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl p-4 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: slide.accent + "20" }}>
                  <p className="text-xs mb-2 font-bold tracking-wide" style={{ color: slide.accent }}>📖 平家物語の書き出し（暗唱できると没入感3倍）</p>
                  <p className="text-white text-sm leading-relaxed font-bold mb-3">
                    祇園精舎の鐘の声、諸行無常の響きあり。<br />沙羅双樹の花の色、盛者必衰の理をあらはす。
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                    訳：お寺の鐘の音には「全ては移ろう」という響きがある。<br />どんなに栄えたものも、必ず滅びる。
                  </p>
                </div>
                <div className="rounded-2xl p-4 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: slide.accent + "20" }}>
                  <p className="text-xs mb-3 font-bold tracking-wide" style={{ color: slide.accent }}>🌙 月が出てきたら…</p>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                    和歌や古典では「月」は「過ぎゆく時間」「再会できない別れ」の象徴。<br /><br />
                    舞台中に月が印象的に使われたら、それは<b className="text-white">「もう戻れない何か」</b>を暗示しているかも。
                  </p>
                </div>
              </div>
            )}

            {/* Quiz */}
            {slide.isQuiz && !quizState.done && (
              <div className="flex flex-col gap-4">
                <div className="flex gap-1.5 mb-1">
                  {quizData.map((_, i) => (
                    <div key={i} className="h-1.5 flex-1 rounded-full transition-all"
                      style={{ background: i <= quizState.step ? slide.accent : "rgba(255,255,255,0.15)" }} />
                  ))}
                </div>
                <p className="text-xs font-bold tracking-wide" style={{ color: slide.accent }}>問題 {quizState.step + 1} / {quizData.length}</p>
                <p className="text-white text-sm font-bold leading-relaxed">{quizData[quizState.step].q}</p>
                <div className="flex flex-col gap-2">
                  {quizData[quizState.step].options.map((opt, i) => {
                    const answered = quizState.answers[quizState.step] !== undefined;
                    const isCorrect = i === quizData[quizState.step].correct;
                    const isSelected = quizState.answers[quizState.step] === i;
                    return (
                      <button key={i} onClick={() => answerQuiz(i)}
                        className="text-left rounded-xl px-4 py-3 text-xs border transition-all active:scale-95"
                        style={{
                          borderColor: answered ? (isCorrect ? "#34d399" : isSelected ? "#ef4444" : "rgba(255,255,255,0.1)") : "rgba(255,255,255,0.15)",
                          background: answered ? (isCorrect ? "#34d39915" : isSelected ? "#ef444415" : "rgba(255,255,255,0.03)") : "rgba(255,255,255,0.05)",
                          color: answered ? (isCorrect ? "#34d399" : isSelected ? "#ef4444" : "rgba(255,255,255,0.35)") : "rgba(255,255,255,0.75)",
                        }}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizState.answers[quizState.step] !== undefined && (
                  <div>
                    <div className={`rounded-xl p-3 text-xs mb-3 ${quizState.answers[quizState.step] === quizData[quizState.step].correct ? "bg-emerald-400/10 text-emerald-300" : "bg-red-400/10 text-red-300"}`}>
                      {quizState.answers[quizState.step] === quizData[quizState.step].correct ? "✅ 正解！" : "❌ 不正解"} {quizData[quizState.step].explain}
                    </div>
                    {quizState.step < quizData.length - 1 ? (
                      <button onClick={nextQuiz} className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-95"
                        style={{ background: slide.accent, color: "#050510" }}>
                        次の問題 →
                      </button>
                    ) : (
                      <button onClick={() => setQuizState(s => ({ ...s, done: true }))} className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-95"
                        style={{ background: slide.accent, color: "#050510" }}>
                        結果を見る 🎉
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
            {slide.isQuiz && quizState.done && (
              <div className="flex flex-col items-center gap-4 py-2">
                <div className="text-6xl float-anim">{score === 3 ? "🎊" : score === 2 ? "🌟" : "📖"}</div>
                <p className="text-white font-bold text-xl">{score} / 3 正解</p>
                <p className="text-sm" style={{ color: slide.accent }}>
                  {score === 3 ? "完璧！観劇準備バッチリ🎭" : score === 2 ? "よくできました！あと一息✨" : "もう一回スライド見直してみて📖"}
                </p>
                <div className="flex flex-col gap-2 w-full">
                  {quizData.map((q, i) => (
                    <div key={i} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs ${quizState.answers[i] === q.correct ? "bg-emerald-400/10 text-emerald-300" : "bg-red-400/10 text-red-300"}`}>
                      <span>{quizState.answers[i] === q.correct ? "✅" : "❌"}</span>
                      <span className="truncate">{q.q.slice(0, 22)}…</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Final */}
            {slide.isFinal && (
              <div className="flex flex-col gap-2.5">
                {slide.checkList.map((item, i) => {
                  const isChecked = checked.includes(i);
                  return (
                    <button key={i} onClick={() => setChecked(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i])}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 border text-left transition-all active:scale-98"
                      style={{
                        background: isChecked ? slide.accent + "15" : "rgba(255,255,255,0.04)",
                        borderColor: isChecked ? slide.accent + "60" : "rgba(255,255,255,0.1)",
                      }}>
                      <span className="text-xl">{item.icon}</span>
                      <p className="text-sm flex-1" style={{ color: isChecked ? "white" : "rgba(255,255,255,0.65)" }}>{item.text}</p>
                      <span className="text-sm" style={{ color: isChecked ? slide.accent : "rgba(255,255,255,0.2)" }}>
                        {isChecked ? "✓" : "○"}
                      </span>
                    </button>
                  );
                })}
                {checked.length === slide.checkList.length && (
                  <div className="rounded-2xl p-5 text-center mt-2 border" style={{ background: slide.accent + "15", borderColor: slide.accent + "40" }}>
                    <div className="text-4xl mb-2 float-anim">🌙</div>
                    <p className="font-bold text-white text-lg">全部チェック完了！</p>
                    <p className="text-xs mt-1" style={{ color: slide.accent }}>最高の観劇を✨</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="relative z-10 px-4 pb-6 flex gap-3">
        <button onClick={() => go(-1)} disabled={current === 0}
          className="flex-1 py-3.5 rounded-2xl border text-sm font-bold transition-all active:scale-95 disabled:opacity-20"
          style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }}>
          ← 戻る
        </button>
        <button onClick={() => go(1)} disabled={current === slides.length - 1}
          className="flex-[2] py-3.5 rounded-2xl font-bold text-sm transition-all active:scale-95 disabled:opacity-30"
          style={{ background: slide.accent, color: "#050510" }}>
          {current === slides.length - 1 ? "完了！" : "次へ →"}
        </button>
      </div>
    </div>
  );
}
