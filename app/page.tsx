"use client";

import { useEffect, useState } from "react";

type IconName = "spark" | "clock" | "chat" | "heart" | "tone" | "check" | "arrow" | "menu" | "bolt" | "people" | "memory" | "shield" | "signal";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    spark: <><path d="m12 2 1.6 5.1L19 9l-5.4 1.9L12 16l-1.6-5.1L5 9l5.4-1.9L12 2Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" /><path d="M8 9h8M8 13h5" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    tone: <><path d="M4 5h16M7 9h10M6 13h12M9 17h6" /><path d="M12 21h.01" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    menu: <path d="M4 8h16M4 16h16" />,
    bolt: <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z" />,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    memory: <><path d="M9 4.5A3 3 0 0 1 12 2a3 3 0 0 1 3 2.5A3.5 3.5 0 0 1 18.5 8c0 .5-.1 1-.3 1.4A4 4 0 0 1 18 17a3.5 3.5 0 0 1-5.8 2.6L12 20l-.2-.4A3.5 3.5 0 0 1 6 17a4 4 0 0 1-.2-7.6A3.5 3.5 0 0 1 9 4.5Z" /><path d="M12 5v15M8 9h4M12 13h4" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    signal: <><path d="M4 18v2M9 14v6M14 9v11M19 4v16" /></>,
  };

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const stages = [
  { name: "貼上對話", eyebrow: "先看懂，再回覆", title: "把猜測，變成看得懂的訊號。", description: "貼上訊息或上傳對話截圖，VibeSync 會整理聊天脈絡、互動溫度與值得留意的細節。", status: "脈絡已讀懂", accent: "#8b5cf6", score: "78", signal: "舒服升溫", rows: [["回覆投入度", "比上週更高", "signal"], ["主動開話題", "最近 3 次", "chat"], ["情緒線索", "輕鬆、願意延伸", "heart"]] },
  { name: "選擇語氣", eyebrow: "像你，不像罐頭", title: "每個建議，都保留你的說話方式。", description: "自然、幽默、溫柔或直接——先選擇你想傳達的感覺，再微調成真正會從你口中說出的話。", status: "3 個回覆方向", accent: "#ff7a32", score: "3", signal: "自然推進", rows: [["自然", "輕鬆接住話題", "chat"], ["帶點曖昧", "把距離拉近一點", "heart"], ["直接", "清楚提出邀約", "bolt"]] },
  { name: "實戰練習", eyebrow: "先練一次，再出手", title: "重要對話，先在練習室走一遍。", description: "用 AI 模擬不同回應與情境，練習開場、接球和邀約，在真實聊天裡更自在地做自己。", status: "準備度 92%", accent: "#f054a5", score: "92", signal: "可以出手", rows: [["開場自然度", "很好", "spark"], ["追問節奏", "剛剛好", "clock"], ["邀約清晰度", "再直接一點", "tone"]] },
] as const;

function Brand() {
  return <a className="brand" href="#top" aria-label="VibeSync 首頁"><span className="brand-mark"><Icon name="spark" size={17} /></span><span>VIBESYNC</span></a>;
}

function Phone({ stage }: { stage: (typeof stages)[number] }) {
  return (
    <div className="phone-shell" aria-label={`${stage.name} App 預覽`}><div className="phone-screen">
      <div className="status-bar"><span>9:41</span><span>● ● ▰</span></div>
      <div className="app-topbar"><span className="round-button">‹</span><span className="app-title">對話教練</span><span className="round-button">•••</span></div>
      <div className="route-card vibe-card">
        <div className="route-head"><span className="airline-badge"><Icon name="heart" size={13} /></span><span>你們的聊天節奏</span><b style={{ color: stage.accent }}>{stage.status}</b></div>
        <div className="route-airports signal-score"><div><strong>{stage.score}</strong><span>互動分數</span></div><div className="route-line"><span className="plane-dot"><Icon name="spark" size={13} /></span></div><div><strong>{stage.signal}</strong><span>目前訊號</span></div></div>
        <div className="route-times"><div><strong>她願意延伸話題</strong><span>正向訊號</span></div><div><strong>不必急著加速</strong><span>下一步</span></div></div>
      </div>
      <p className="app-section-title">此刻最值得注意</p>
      <div className="detail-list">{stage.rows.map(([label, value, icon]) => <div className="detail-row" key={label}><span className="detail-icon"><Icon name={icon as IconName} size={16} /></span><span><small>{label}</small><strong>{value}</strong></span><span className="chevron">›</span></div>)}</div>
      <div className="mini-map chat-snippet"><span className="bubble bubble-a">今天那家店真的不錯</span><span className="bubble bubble-b">那下次換我帶路 😌</span></div>
      <div className="home-indicator" />
    </div></div>
  );
}

function Notice({ className, title, detail, icon }: { className: string; title: string; detail: string; icon: IconName }) {
  return <div className={`floating-notice ${className}`}><span className="notice-icon"><Icon name={icon} size={18} /></span><span><b>{title}</b><small>{detail}</small></span><time>現在</time></div>;
}

const appStoreUrl = "https://apps.apple.com/us/app/vibesync/id6760161877";

export default function Home() {
  const [stageIndex, setStageIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { const id = window.setInterval(() => setStageIndex((current) => (current + 1) % stages.length), 6000); return () => window.clearInterval(id); }, []);
  const stage = stages[stageIndex];

  return <main id="top">
    <div className="announcement"><span className="live-dot" />AI 實戰練習室已上線<span className="announcement-arrow">→</span></div>
    <header className="site-header"><Brand /><nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="主選單"><a href="#experience">怎麼運作</a><a href="#intelligence">AI 教練</a><a href="#passport">成長紀錄</a><a href="#stories">使用心得</a></nav><a className="header-cta" href={appStoreUrl} target="_blank" rel="noreferrer">下載 App <span>↗</span></a><button className="menu-button" aria-label="開啟選單" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" size={22} /></button></header>

    <section className="hero">
      <div className="hero-copy"><p className="kicker">你的 AI 戀愛教練</p><h1>讀懂聊天。<br /><span>回得更像你。</span></h1><p className="hero-description">從對話訊號、回覆方向到情境練習，VibeSync 幫你少一點內耗，多一點自然的靠近。</p><div className="hero-actions"><a className="primary-button" href={appStoreUrl} target="_blank" rel="noreferrer"><span className="button-plane"><Icon name="spark" size={18} /></span>免費下載 iPhone 版</a><a className="text-button" href="#experience">看看怎麼運作 <Icon name="arrow" size={16} /></a></div><div className="award-row"><div className="award"><span className="award-symbol">✦</span><span><b>CONTEXT AWARE</b><small>記得你們的節奏</small></span></div><div className="award"><span className="award-symbol">◉</span><span><b>PRIVACY FIRST</b><small>由你決定何時使用 AI</small></span></div></div></div>
      <div className="hero-product"><div className="radar radar-one" /><div className="radar radar-two" /><Notice className="notice-one" icon="signal" title="聊天熱度上升" detail="她開始主動延伸話題" /><Notice className="notice-two" icon="heart" title="正向訊號" detail="回覆更長，也更有情緒" /><Notice className="notice-three" icon="spark" title="現在適合推進" detail="可以自然提出下一次邀約" /><div className="hero-phone-wrap"><Phone stage={stages[0]} /></div><div className="status-pill"><span /><b>你們的節奏</b><small>舒服升溫</small></div></div>
    </section>

    <section className="trust-strip" aria-label="產品特色"><p>不只告訴你怎麼回</p><span>VIBESYNC</span><p>更幫你讀懂正在發生什麼</p><span>AI COACH</span><p>每次建議都有上下文</p></section>

    <section className="journey" id="experience">
      <div className="section-intro"><p className="kicker light">從看不懂，到有方向</p><h2>一個介面。<br />陪你走過每個關鍵時刻。</h2><p>VibeSync 會跟著聊天階段改變重點：先整理脈絡，再挑選語氣，最後陪你練到可以自然出手。</p></div>
      <div className="stage-tabs" role="tablist" aria-label="使用流程">{stages.map((item, index) => <button key={item.name} className={index === stageIndex ? "active" : ""} onClick={() => setStageIndex(index)} role="tab" aria-selected={index === stageIndex}><span>0{index + 1}</span>{item.name}<i><em /></i></button>)}</div>
      <div className="stage-content" key={stage.name}><div className="stage-copy"><p className="stage-eyebrow"><span style={{ background: stage.accent }} />{stage.eyebrow}</p><h3>{stage.title}</h3><p>{stage.description}</p><a href="#intelligence">探索完整 AI 教練體驗 <Icon name="arrow" size={17} /></a></div><div className="stage-visual"><div className="stage-orbit orbit-one" /><div className="stage-orbit orbit-two" /><Phone stage={stage} /><div className="stage-card stage-card-top"><small>下一個自然動作</small><b>把共同話題變成邀約</b><span>清楚，但不需要給對方壓力。</span></div><div className="stage-card stage-card-bottom"><span className="green-check"><Icon name="check" size={16} /></span><b>這句很像你</b><small>語氣自然度 94%</small></div></div></div>
    </section>

    <section className="intelligence" id="intelligence">
      <div className="intelligence-heading"><p className="kicker">有洞察，也有人味</p><h2>讀懂訊號，<br /><span>不替你做決定。</span></h2><p>把散落在訊息裡的情緒、投入度與節奏整理成清楚線索；最後要怎麼回，永遠由你選擇。</p></div>
      <div className="intel-grid">
        <article className="intel-card prediction-card"><div className="card-label"><span><Icon name="signal" size={16} /></span>聊天熱度趨勢</div><h3>看見變化，<br />不用反覆猜。</h3><p>回覆長度、主動程度與情緒線索，整理成一條看得懂的互動趨勢。</p><div className="forecast-ui"><div className="forecast-head"><span>互動投入度</span><b>穩定升溫</b></div><div className="chart-grid"><span /><span /><span /><span /></div><div className="chart-area"><i className="chart-line line-a" /><i className="chart-line line-b" /><em className="chart-now">現在</em><b className="chart-value">78</b></div><div className="chart-axis"><span>週一</span><span>週三</span><span>週五</span><span>今天</span></div><div className="forecast-reason"><span className="reason-icon"><Icon name="chat" size={15} /></span><span><small>主要訊號</small><b>她開始主動延伸你的話題</b></span></div></div></article>
        <article className="intel-card aircraft-card"><div className="card-label dark-label"><span><Icon name="memory" size={15} /></span>脈絡記憶</div><h3>每一次建議，<br />都記得前面聊過什麼。</h3><div className="aircraft-map"><span className="map-land land-one" /><span className="map-land land-two" /><span className="air-path" /><span className="air-node node-one"><i />初識<small>互相探索</small></span><span className="air-node node-two"><i />熟悉<small>分享日常</small></span><span className="air-node node-three"><i />靠近<small>自然邀約</small></span><span className="aircraft-plane"><Icon name="heart" size={20} /></span></div><div className="aircraft-bottom"><div><small>最近共同話題</small><b>展覽 · 咖啡 · 貓</b></div><div><small>下一步</small><b>提出邀約</b></div></div></article>
        <article className="intel-card tower-card"><div className="tower-copy"><div className="card-label dark-label"><span><Icon name="signal" size={15} /></span>訊號解讀</div><h3>微妙的語氣，<br />翻成清楚的提醒。</h3><p>看見對方正在接球、保留或需要空間，不把任何單一訊息過度解讀。</p></div><div className="advisory-card"><div className="advisory-top"><span className="storm-icon"><Icon name="heart" size={20} /></span><span><small>這段對話</small><b>互動舒服，有來有往</b></span><em>即時</em></div><p>對方不只回答問題，也主動分享新細節。現在適合延伸共同興趣，不必急著定義關係。</p><div className="advisory-meter"><span style={{ width: "78%" }} /><i>投入訊號 <b>78 / 100</b></i></div><div className="advisory-source">依目前對話脈絡整理 · 僅供參考</div></div></article>
        <article className="intel-card alerts-card"><div className="alerts-copy"><div className="card-label white-label"><span><Icon name="tone" size={15} /></span>多種回覆語氣</div><h3>有方向，<br />也保留你的聲音。</h3><p>每一種建議都能再改，直到它真正像你。</p></div><div className="alert-stack"><Notice className="alert-a" icon="chat" title="自然" detail="那下次換我帶你去 😌" /><Notice className="alert-b" icon="heart" title="帶點曖昧" detail="這是在暗示我約你嗎？" /><Notice className="alert-c" icon="bolt" title="直接" detail="週六有空嗎？一起去看看" /></div></article>
      </div>
    </section>

    <section className="friends-section"><div className="friends-copy"><p className="kicker pale">AI 實戰練習室</p><h2>先練一次。<br />真實聊天更有底氣。</h2><p>練開場、接話、曖昧升溫或提出邀約。AI 會切換不同個性與反應，讓你在沒有壓力的地方找到自己的節奏。</p><div className="friend-points"><span><i><Icon name="people" size={17} /></i>多種互動個性</span><span><i><Icon name="bolt" size={17} /></i>每回合即時教練回饋</span></div></div><div className="friends-visual"><div className="contact-ring ring-one"><span className="avatar avatar-a">暖</span><small>溫柔型</small></div><div className="contact-ring ring-two"><span className="avatar avatar-b">酷</span><small>慢熱型</small></div><div className="contact-ring ring-three"><span className="avatar avatar-c">聊</span><small>健談型</small></div><div className="trip-share-card"><div className="share-route"><span>開場</span><i><Icon name="spark" size={18} /></i><span>邀約</span></div><p>情境：第一次約會後</p><small>目標 · 自然延續下一次見面</small><div className="share-progress"><span /></div><div className="share-avatars"><i>暖</i><i>酷</i><i>聊</i><b>+6</b></div></div><div className="landed-notice"><span><Icon name="check" size={19} /></span><div><b>這次回得很自然</b><small>清楚、有溫度，也留有空間</small></div></div></div></section>

    <section className="passport-section" id="passport"><div className="passport-heading"><p className="kicker warm">你的聊天成長紀錄</p><h2>每一次練習，<br />都讓你更像自己。</h2><p>留下你擅長的語氣、常卡住的情境與逐漸變好的地方，讓教練建議越來越貼近你。</p></div><div className="passport-showcase"><div className="passport-book"><div className="passport-cover"><span className="passport-brand"><Icon name="spark" size={19} /> VIBESYNC</span><div className="globe-lines"><span /><i /><b /></div><p>MY VIBE<br />JOURNAL</p><small>2026</small></div><div className="passport-page"><div className="passport-map"><span className="world-shape world-a" /><span className="world-shape world-b" /><i className="passport-route route-one" /><i className="passport-route route-two" /><em className="passport-dot dot-one" /><em className="passport-dot dot-two" /><em className="passport-dot dot-three" /></div><div className="passport-stats"><div><strong>42</strong><small>練習回合</small></div><div><strong>86%</strong><small>自然度</small></div><div><strong>12</strong><small>突破情境</small></div></div></div></div><div className="passport-side-stats"><article><small>最像你的語氣</small><div><b>自然</b><span><Icon name="heart" size={13} /></span><b>溫柔</b></div><p>不過度用力，也不藏住在意</p></article><article><small>本月進步最多</small><strong>+24%</strong><p>更敢清楚提出下一次邀約</p></article><article><small>下一個練習目標</small><strong>接住球</strong><p>少想標準答案，多回應真實感受</p></article></div></div></section>

    <section className="airports-section"><div className="airports-heading"><p className="kicker sky">每段關係，獨立一套脈絡</p><h2>記得每個人。<br />也記得不同的相處節奏。</h2><p>把重要背景、共同話題與互動階段放在同一個低負擔畫面，需要時再展開細節。</p></div><div className="airport-dashboard"><div className="airport-toolbar"><div><span className="airport-code">VS</span><span><b>互動作戰板</b><small>4 段對話 · 剛剛更新</small></span></div><span className="operating"><i />脈絡同步完成</span></div><div className="airport-metrics"><div><small>舒服升溫</small><strong>2</strong><span className="up">↑ 1 本週</span></div><div><small>等待回覆</small><strong>1</strong><span>不用急著追問</span></div><div><small>練習完成</small><strong>42</strong><span>共 186 回合</span></div><div><small>本週狀態</small><strong>穩</strong><span>照自己的步調</span></div></div><div className="airport-body"><div className="flight-board"><div className="board-head"><span>對話</span><span>共同話題</span><span>最近互動</span><span>節奏</span></div>{[["小安","展覽・咖啡","剛剛","升溫"],["Mina","旅行・攝影","2 小時","舒服"],["Jess","音樂・跑步","昨天","觀察"],["Ray","電影・小吃","週一","待回覆"],["K","貓・設計","週日","舒服"]].map((item,index)=><div className="board-row" key={item[0]}><span><i className={`airline-color color-${index}`} />{item[0]}</span><span>{item[1]}</span><span>{item[2]}</span><span className={item[3]==="待回覆"?"hold":"good"}>{item[3]}</span></div>)}</div><div className="airport-summary"><div className="summary-pulse"><span /><i /><b /></div><small>本週教練摘要</small><h3>你正在變得更直接。</h3><p>你開始把喜歡與邀請說清楚，同時保留對方選擇的空間。這是很成熟的推進方式。</p><div className="summary-tags"><span>語氣自然</span><span>界線清楚</span><span>不過度猜測</span></div><em>剛剛更新</em></div></div></div></section>

    <section className="details-section"><div className="details-heading"><p className="kicker">從細節開始值得信任</p><h2>底層很聰明。<br />使用起來很輕。</h2></div><div className="detail-bento"><article className="detail-feature privacy-feature"><span className="feature-icon"><Icon name="shield" size={20} /></span><div><p>隱私優先</p><h3>對話是你的。主導權也是。</h3><small>預設以本機處理為優先；只有你主動要求時才使用 AI，不會替你傳送訊息。</small></div><div className="privacy-lock"><span><Icon name="shield" size={35} /></span><i className="lock-ring ring-a" /><i className="lock-ring ring-b" /></div></article><article className="detail-feature family-feature"><span className="feature-icon"><Icon name="tone" size={20} /></span><div><p>多種語氣</p><h3>同一個意思。<br />找到最像你的說法。</h3><small>自然、幽默、溫柔或直接，都能自由微調。</small></div><div className="family-row"><i>自然</i><i>暖</i><i>幽默</i><i>直接</i><b>+</b></div></article><article className="detail-feature global-feature"><span className="feature-icon"><Icon name="memory" size={20} /></span><div><p>個人化記憶</p><h3>教練越用，越懂你的節奏。</h3><small>記住偏好與重要脈絡，不需要每次重新解釋。</small></div><div className="city-ticker"><span>說話方式 <b>自然直接</b></span><span>偏好節奏 <b>慢慢升溫</b></span><span>擅長情境 <b>延伸話題</b></span><span>練習重點 <b>清楚邀約</b></span></div></article></div></section>

    <section className="stories-section" id="stories"><div className="stories-heading"><p className="kicker">從想太多，到聊得像自己</p><h2>不是變成話術高手。<br />是更自在地表達自己。</h2><p>真正好的教練，不給你保證；它給你更清楚的方向與更多練習的勇氣。</p></div><div className="review-grid"><article className="review-card featured-review"><div className="quote-mark">“</div><blockquote>以前每句都會改十次。現在我知道自己在擔心什麼，也敢把真正想說的話傳出去。</blockquote><div className="reviewer"><span>YC</span><div><b>Y.C.</b><small>VibeSync 使用者</small></div></div></article><article className="review-card"><div className="review-stars">★★★★★</div><h3>不是罐頭回覆，真的像我</h3><p>我最喜歡可以切換語氣再自己改。它給方向，但最後的那句話還是我的。</p><div className="review-meta"><b>Wen</b><span>App 使用心得</span></div></article><article className="review-card dark-review"><div className="review-stars">★★★★★</div><h3>練習室意外地有用</h3><p>把原本最怕的邀約場景先走一遍，真正聊到時沒有那麼慌，也比較能聽對方在說什麼。</p><div className="review-meta"><b>Kevin</b><span>完成 28 次練習</span></div></article></div></section>

    <section className="download-section" id="download"><div className="download-radar radar-a" /><div className="download-radar radar-b" /><div className="download-plane"><Icon name="spark" size={54} /></div><p className="kicker pale">下次收到訊息，不再只靠猜</p><h2>更懂對話。<br />也更懂自己。</h2><p>免費開始。只有你主動要求時，VibeSync 才會使用 AI 協助分析或提供回覆方向。</p><a className="download-button" href={appStoreUrl} target="_blank" rel="noreferrer"><span>●</span><span><small>Download on the</small><b>App Store</b></span></a><small className="download-note">適用於 iPhone 與 iPad · 方案與功能依 App 內顯示為準</small></section>

    <footer className="site-footer"><div className="footer-main"><div><Brand /><p>VibeSync 是你的 AI 對話教練：幫你整理脈絡、準備回覆、練習重要時刻，但不替你說話。</p></div><div className="footer-links"><div><b>產品</b><a href="#experience">怎麼運作</a><a href="#intelligence">AI 教練</a><a href="#passport">成長紀錄</a><a href="#download">下載</a></div><div><b>探索</b><a href="#stories">使用心得</a><a href="#top">實戰練習室</a><a href="https://vibesyncai.app/support" target="_blank" rel="noreferrer">支援</a></div><div><b>條款</b><a href="https://vibesyncai.app/privacy" target="_blank" rel="noreferrer">隱私權</a><a href="https://vibesyncai.app/terms" target="_blank" rel="noreferrer">使用條款</a><a href={appStoreUrl} target="_blank" rel="noreferrer">App Store</a></div></div></div><div className="footer-bottom"><span>© 2026 VibeSync</span><span>少一點內耗，多一點真誠的靠近。</span></div></footer>
  </main>;
}
