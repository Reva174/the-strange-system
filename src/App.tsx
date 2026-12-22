import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Activity, ArrowLeft, ArrowRight, AudioLines, BookmarkPlus, Check, ChevronDown, Command, Copy, Eye, FileText, Gauge, Info, Menu, Moon, Radio, Search, ShieldAlert, Sparkles, Trash2, Volume2, VolumeX, X, Zap } from 'lucide-react'
import { anomalies, generateMemory, oddities, rooms, swatches, transmissions } from './data'
import { useSystemStore } from './store'

const links = [
  { to: '/', label: 'Entry', short: '00' },
  { to: '/memory-lab', label: 'Memory Lab', short: '01' },
  { to: '/reality-scanner', label: 'Reality Scanner', short: '02' },
  { to: '/signal-room', label: 'Signal Room', short: '03' },
  { to: '/oddity-lab', label: 'Oddity Lab', short: '04' },
  { to: '/archive', label: 'Archive', short: 'A' },
]

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [booting, setBooting] = useState(() => !sessionStorage.getItem('strange-booted'))
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')
  const [message, setMessage] = useState('THE SYSTEM IS IN ITS USUAL CONDITION.')
  const [logoCount, setLogoCount] = useState(0)
  const visitedRooms = useSystemStore((state) => state.visitedRooms)
  const notify = useSystemStore((state) => state.notify)

  const finishBoot = () => {
    sessionStorage.setItem('strange-booted', 'yes')
    setBooting(false)
  }

  useEffect(() => {
    const timer = window.setTimeout(finishBoot, 1550)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const options = ['THE SYSTEM IS IN ITS USUAL CONDITION.', 'A DOOR HAS BEEN ADDED TO THE BASEMENT.', 'PLEASE DO NOT FEED THE ERROR LOG.', 'IT WAS LIKE THAT WHEN WE GOT HERE.', 'WE ARE NOT EXPECTING ANYONE.']
    const timer = window.setInterval(() => setMessage(options[Math.floor(Math.random() * options.length)]), 11000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement)?.tagName)) {
        event.preventDefault()
        setCommandOpen((open) => !open)
      }
      if (event.key === 'Escape') setCommandOpen(false)
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [])

  useEffect(() => {
    const room = rooms.find((item) => item.path === location.pathname)
    if (!room) return
    const complete = !visitedRooms.includes(room.path) && visitedRooms.length === 3
    useSystemStore.getState().visitRoom(room.path)
    if (complete) window.setTimeout(() => notify('SECRET FOUND · all four rooms have been entered'), 650)
  }, [location.pathname, notify, visitedRooms])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    const move = (event: MouseEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--pointer-x', `${event.clientX}px`)
        root.style.setProperty('--pointer-y', `${event.clientY}px`)
      })
    }
    window.addEventListener('mousemove', move)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('mousemove', move) }
  }, [])

  const handleLogo = () => {
    const next = logoCount + 1
    setLogoCount(next)
    if (next >= 5) {
      setLogoCount(0)
      notify('THE DIRECTOR HAS BEEN IN THE ROOM THE WHOLE TIME.')
    }
  }

  const commandLinks = [...links, { to: '/about', label: 'About', short: 'B' }].filter((link) => `${link.label} ${link.to}`.toLowerCase().includes(commandQuery.toLowerCase()))

  return <div className="app-shell">
    <div className="cursor-orb" aria-hidden="true" />
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <NavLink to="/" className="brand" onClick={handleLogo} aria-label="The Strange System home">
        <span className="brand-stamp" aria-hidden="true">S<span>S</span></span>
        <span className="brand-name">THE STRANGE<br />SYSTEM<span className="brand-dot">.</span></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span className="nav-number">{link.short}</span>{link.label}
        </NavLink>)}
        <NavLink to="/about" className={({ isActive }) => `nav-link nav-about ${isActive ? 'active' : ''}`}><Info size={13} /> About</NavLink>
      </nav>
      <div className="top-status"><span className="status-light" /> <span>ALL SYSTEMS</span><b>UNSURE</b></div>
      <button className="command-hint" aria-label="Open command menu" onClick={() => setCommandOpen(true)}><Command size={14} /><span>/</span></button>
      <button className="mobile-menu" aria-label="Open command menu" onClick={() => setCommandOpen(true)}><Menu size={19} /></button>
    </header>

    <div className="ticker" role="status"><span className="ticker-live"><span /> FIELD NOTE</span><span className="ticker-message">{message}</span><span className="ticker-code">// 0x4F-??</span></div>

    <main id="main-content" className="page-frame">
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }} transition={{ duration: 0.32, ease: 'easeOut' }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/memory-lab" element={<MemoryLab />} />
            <Route path="/reality-scanner" element={<RealityScanner />} />
            <Route path="/signal-room" element={<SignalRoom />} />
            <Route path="/oddity-lab" element={<OddityLab />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </main>

    <footer className="site-footer"><span>DEPARTMENT OF IMPROBABLE OCCURRENCES</span><span className="footer-center"><span className="status-light" /> SINCE APPROX. 19—</span><span>PLEASE LEAVE REALITY AS YOU FOUND IT <span className="footer-smile">☺</span></span></footer>

    <Toast />
    <AnimatePresence>{booting && <motion.div className="boot-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="boot-card"><div className="boot-icon"><Activity size={23} /></div><p className="micro-label">UNAUTHORIZED BOOT SEQUENCE · 0:00:{Math.floor((Date.now() % 100) + 10)}</p><h2>Waking up<br /><span>the strange.</span></h2><div className="boot-track"><motion.i initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.35, ease: 'linear' }} /></div><div className="boot-footer"><span>PLEASE STAND BY (OR SIT DOWN)</span><button onClick={finishBoot}>SKIP INTRO <ArrowRight size={13} /></button></div></div>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>{commandOpen && <motion.div className="command-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false) }}>
      <motion.div className="command-box" initial={{ y: 15, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, scale: 0.98 }} role="dialog" aria-modal="true" aria-label="System navigation">
        <div className="command-title"><Command size={16} /><span>WHERE DO YOU THINK YOU'RE GOING?</span><button onClick={() => setCommandOpen(false)} aria-label="Close command menu"><X size={17} /></button></div>
        <div className="command-search"><Search size={17} /><input autoFocus value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="Type a destination..." /></div>
        <div className="command-results">{commandLinks.map((link) => <button key={link.to} onClick={() => { navigate(link.to); setCommandOpen(false); setCommandQuery('') }}><span>{link.label}</span><span>{link.to}<ArrowRight size={14} /></span></button>)}</div>
        <div className="command-foot">PRESS <kbd>ESC</kbd> TO RETURN TO YOUR PREVIOUS SUSPICIONS</div>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </div>
}

function PageHeading({ eyebrow, title, detail, index }: { eyebrow: string; title: React.ReactNode; detail: string; index: string }) {
  return <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-star">✳</span>{eyebrow}</div><h1>{title}</h1><p>{detail}</p></div><div className="page-index"><span>ROOM</span><strong>{index}</strong><span>DO NOT COPY</span></div></div>
}

function CardLabel({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return <div className="card-label"><span><i />{children}</span>{right}</div>
}

function SaveButton({ kind, title, detail }: { kind: string; title: string; detail: string }) {
  const addDiscovery = useSystemStore((state) => state.addDiscovery)
  const [savedKey, setSavedKey] = useState<string | null>(null)
  const currentKey = JSON.stringify([kind, title, detail])
  const saved = savedKey === currentKey
  return <button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => { addDiscovery(kind, title, detail); setSavedKey(currentKey) }}><BookmarkPlus size={15} />{saved ? 'FILED' : 'SAVE DISCOVERY'}{saved && <Check size={14} />}</button>
}

function Home() {
  const discoveries = useSystemStore((state) => state.discoveries)
  const notify = useSystemStore((state) => state.notify)
  return <div className="home-view">
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-tag"><span className="tag-asterisk">✳</span> FIELD STATION Nº 04 <span className="tag-divider">/</span> EST. WHENEVER</div>
        <h1><span>EVERYTHING</span><span>IS <em>FUNCTIONING.</em></span><span className="hero-last">NOTHING IS <i>NORMAL.</i></span></h1>
        <p className="hero-deck">A small collection of tools for looking at the parts of reality that keep looking back.</p>
        <div className="hero-actions"><NavLink className="enter-button" to="/memory-lab"><span>ENTER THE SYSTEM</span><ArrowRight size={18} /></NavLink><span className="no-warranty">NO WARRANTY<br />ON THE WAY BACK</span></div>
        <div className="hero-coordinates"><span>37° 09' SOMETHING</span><span>BEARING: STRANGE</span><span>☼ YOU ARE HERE(ISH)</span></div>
      </div>
      <div className="hero-art" aria-label="A floating eye-like orbital instrument" role="img">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="orbit-dash" />
        <div className="art-sun"><div className="sun-ring" /><div className="sun-eye"><span /></div><span className="sun-shine">✳</span><span className="sun-label label-top">OBSERVATION<br />WITHOUT CONSENT</span><span className="sun-label label-bottom">IT HAS NOTICED<br />YOU NOTICING</span></div>
        <span className="orbit-number">FIG. 004-A</span><span className="orbit-sticker">LOOK<br />CLOSER<br /><b>↓</b></span><span className="orbit-cross">＋</span>
      </div>
      <div className="hero-side-stamp"><span>NOT FOR<br />OFFICIAL<br />USE</span><b>⚠</b></div>
    </section>
    <section className="status-strip"><div className="status-big"><span className="status-light" /> STATUS REPORT</div><div><span>REALITY INTEGRITY</span><strong>CONDITIONALLY INTACT <i>??%</i></strong></div><div><span>ACTIVE ANOMALIES</span><strong>AT LEAST <i>3</i></strong></div><div><span>YOUR SAVED FINDINGS</span><strong>{String(discoveries.length).padStart(2, '0')} <i>ITEMS</i></strong></div><button onClick={() => notify('NO REPAIR IS CURRENTLY SCHEDULED.')}>RUN DIAGNOSTICS <ArrowRight size={13} /></button></section>
    <section className="room-section"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-star">✳</span>THE BUILDING HAS FOUR ROOMS</div><h2>Choose a <em>door.</em></h2></div><span className="section-counter">[ 04 WAYS TO BECOME CURIOUS ]</span></div>
      <div className="room-grid">{rooms.map((room) => <NavLink key={room.path} to={room.path} className={`room-card room-${room.color}`}><div className="room-card-top"><span>ROOM {room.number} <span>· OPEN</span></span><span className="room-arrow"><ArrowUpRight /></span></div><div className={`room-illustration illustration-${room.number}`}>{room.number === '01' ? <><span className="mem-shape mem-shape-one" /><span className="mem-shape mem-shape-two" /><span className="mem-eye">◉</span></> : room.number === '02' ? <><span className="scan-rings" /><span className="scan-core">✳</span></> : room.number === '03' ? <><span className="signal-squiggle">∿∿∿</span><span className="signal-dot" /></> : <><span className="odd-planet" /><span className="odd-satellite">✦</span></>}</div><div className="room-card-bottom"><h3>{room.name}</h3><p>{room.note}</p><div className="room-open">OPEN ROOM <ArrowRight size={13} /></div></div><span className="room-watermark">{room.mark}</span></NavLink>)}</div>
    </section>
    <section className="bottom-note"><div className="note-symbol">“</div><div><p>WE HAVE NO PROOF THE BUILDING IS ALIVE.</p><span>THE BUILDING HAS NOT COMMENTED.</span></div><NavLink to="/about">READ THE DOCUMENTATION <ArrowRight size={14} /></NavLink></section>
  </div>
}

function ArrowUpRight() { return <ArrowRight size={16} className="angled-arrow" /> }

function MemoryLab() {
  const [first, setFirst] = useState(''); const [second, setSecond] = useState(''); const [memory, setMemory] = useState(''); const [record, setRecord] = useState(1)
  const notify = useSystemStore((state) => state.notify)
  const make = (random = false) => { if (!random && !first.trim() && !second.trim()) { notify('FEED THE MACHINE ONE LITTLE MEMORY FIRST.'); return } setMemory(generateMemory(random ? '' : first, random ? '' : second)); setRecord((value) => value + 1) }
  const copy = async () => { try { await navigator.clipboard.writeText(memory); notify('COPIED. YOUR CLIPBOARD FEELS DIFFERENT NOW.') } catch { notify('CLIPBOARD NOT AVAILABLE IN THIS ROOM.') } }
  return <div className="room-view"><PageHeading eyebrow="ROOM 01 · EXPERIMENTAL RECOLLECTION" title={<>Memory <em>Lab</em></>} detail="Two things you remember. One thing that absolutely did not happen." index="01" />
    <div className="memory-layout"><section className="instrument-panel memory-panel"><CardLabel right={<span className="panel-status"><span /> LISTENING</span>}>INPUT MEMORIES</CardLabel><div className="memory-intro"><span className="memory-icon"><Moon size={20} /></span><p>Give the apparatus two fragments. They needn't be true. It can work with that.</p></div><label className="field-label" htmlFor="memory-a"><span>01 / A THING YOU REMEMBER</span><span>OPTIONAL</span></label><input id="memory-a" className="system-input" maxLength={90} placeholder="e.g. the kitchen light at 2am" value={first} onChange={(event) => setFirst(event.target.value)} /><label className="field-label" htmlFor="memory-b"><span>02 / ANOTHER THING</span><span>OPTIONAL</span></label><input id="memory-b" className="system-input" maxLength={90} placeholder="e.g. a birthday that felt too long" value={second} onChange={(event) => setSecond(event.target.value)} /><div className="form-foot"><button className="soft-button" onClick={() => make(true)}><Sparkles size={15} /> SURPRISE ME</button><button className="primary-button" onClick={() => make()}><span>RECONSTRUCT</span><ArrowRight size={16} /></button></div><div className="machine-foot"><span><i /> MACHINE 01 READY</span><span>DO NOT INGEST OUTPUT</span></div></section>
      <section className={`memory-output ${memory ? 'has-memory' : ''}`}><CardLabel right={<span>FILE / R-{String(record).padStart(3, '0')}</span>}>RECONSTRUCTED MEMORY</CardLabel>{memory ? <><div className="memory-paper"><div className="paper-stamp">UNVERIFIED<br />✳</div><span className="paper-meta">RECOLLECTION Nº 0{record} · STATUS: BORROWED</span><p>{memory}</p><div className="paper-bottom"><span>WITNESS SIGNATURE: [MISSING]</span><span>INK STILL WET</span></div><div className="paper-stain" /></div><div className="output-actions"><button className="soft-button" onClick={copy}><Copy size={14} /> COPY RECORD</button><SaveButton kind="memory" title={`Recollection R-${String(record).padStart(3, '0')}`} detail={memory} /></div></> : <div className="empty-recollection"><div className="empty-orbit"><span>?</span><i /><b /></div><strong>NOTHING REMEMBERED<br />YET.</strong><p>That feels familiar.</p><span className="file-mark">FILE WILL APPEAR HERE AFTER RECONSTRUCTION</span></div>}</section></div>
    <div className="room-footnote"><span>NOTE FROM THE TECHNICIAN</span><p>Some memories are assembled backwards. This is one of them.</p><span className="footnote-scribble">probably — M.</span></div>
  </div>
}

function RealityScanner() {
  const [scanning, setScanning] = useState(false); const [result, setResult] = useState<(typeof anomalies)[number] | null>(null); const [scans, setScans] = useState(0)
  const startScan = () => { if (scanning) return; setScanning(true); setResult(null); window.setTimeout(() => { const found = anomalies[Math.floor(Math.random() * anomalies.length)]; setResult(found); setScanning(false); setScans((number) => number + 1) }, 1800) }
  return <div className="room-view"><PageHeading eyebrow="ROOM 02 · SPATIAL INTEGRITY DIVISION" title={<>Reality <em>Scanner</em></>} detail="Place the cursor near the phenomenon. Pretend this will help." index="02" />
    <div className="scanner-layout"><section className={`scanner-screen ${scanning ? 'is-scanning' : ''}`}><div className="scanner-topline"><span><span className="status-light" /> LIVE FEED / EAST WING</span><span>COORD: 0x00—WHERE</span></div><div className="scanner-grid"><div className="scan-crosshair scan-crosshair-one" /><div className="scan-crosshair scan-crosshair-two" /><div className="scan-wave wave-a" /><div className="scan-wave wave-b" /><div className="scan-planet"><span className="planet-eye">◉</span></div><div className="scan-data data-one">REFRACTION<br /><b>+0.08°</b></div><div className="scan-data data-two">LOCAL TIME<br /><b>ROUGHLY NOW</b></div><div className="scan-sweep" /><div className="scan-corner corner-a" /><div className="scan-corner corner-b" /><div className="scan-corner corner-c" /><div className="scan-corner corner-d" />{scanning && <div className="scan-label-live"><span /> SEARCHING FOR THE UNLIKELY</div>}</div><div className="scanner-bottomline"><span>VISUAL SPECTRUM <b>●●●○○</b></span><span>ANOMALY COUNT: {String(scans).padStart(2, '0')}</span><span className="scan-bottom-right">DO NOT STARE BACK</span></div></section>
      <aside className="scanner-controls"><CardLabel right={<span>UNIT / RS-2</span>}>FIELD CONTROLS</CardLabel><div className="instrument-readout"><Gauge size={18} /><div><span>DETECTION SENSITIVITY</span><b>{scanning ? 'CALIBRATING...' : result ? `${result.severity}%` : 'NOT CALIBRATED'}</b></div></div><div className="meter"><i style={{ width: scanning ? '80%' : result ? `${result.severity}%` : '8%' }} /></div><div className="control-stat"><span>AMBIENT WEIRDNESS</span><strong><span className="status-light" /> ELEVATED, PROBABLY</strong></div><div className="control-stat"><span>CONTAINMENT FIELD</span><strong>DECORATIVE ONLY</strong></div><button className="scan-button" disabled={scanning} onClick={startScan}>{scanning ? <><span className="loading-dots">SCANNING<span>.</span><span>.</span><span>.</span></span><Activity size={17} /></> : <><span>INITIATE SCAN</span><Zap size={17} /></>}</button><span className="scanner-warning"><ShieldAlert size={13} /> KEEP SMALL CHILDREN AND LARGE THOUGHTS CLEAR.</span></aside></div>
    <section className={`anomaly-result ${result ? 'visible' : ''}`} aria-live="polite"><div className="result-heading"><span><i /> MOST RECENT FINDING</span><span>REPORT 0x-{String(scans).padStart(3, '0')}</span></div>{result ? <div className="result-content"><div className="result-icon">!</div><div className="result-main"><span className="result-code">{result.code} · CLASS {result.severity > 75 ? 'III' : result.severity > 55 ? 'II' : 'I'}</span><h2>{result.name}</h2><p>{result.detail}</p></div><div className="result-severity"><span>SEVERITY</span><strong>{result.severity}<small>%</small></strong><div className="meter"><i style={{ width: `${result.severity}%` }} /></div></div><SaveButton kind="anomaly" title={result.name} detail={result.detail} /></div> : <div className="no-scan"><span>⌁</span><p>{scanning ? 'THE ROOM IS BEING ASKED TO HOLD STILL...' : 'NO RECENT FINDINGS. THAT DOES NOT MEAN THERE ARE NONE.'}</p><span className="crosshair-mini">＋</span></div>}</section>
  </div>
}

function SignalRoom() {
  const [frequency, setFrequency] = useState(104.7); const [stationIndex, setStationIndex] = useState(0); const [soundOn, setSoundOn] = useState(false); const [messageIndex, setMessageIndex] = useState(0)
  const audioRef = useRef<AudioContext | null>(null); const oscillatorRef = useRef<OscillatorNode | null>(null)
  const stations = [{ name: 'THE HOUSE', freq: 104.7, tone: 'residence' }, { name: 'NIGHT WEATHER', freq: 88.3, tone: 'forecast' }, { name: 'STATION NOBODY', freq: 131.9, tone: 'unclaimed' }]
  const selectStation = (index: number) => { setStationIndex(index); setFrequency(stations[index].freq); setMessageIndex((n) => (n + 1) % transmissions.length) }
  const toggleSound = async () => {
    if (soundOn) { oscillatorRef.current?.stop(); oscillatorRef.current = null; setSoundOn(false); return }
    try {
      const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctx) throw new Error('Audio unavailable')
      const context = audioRef.current ?? new Ctx(); audioRef.current = context
      await context.resume()
      const oscillator = context.createOscillator(); const gain = context.createGain()
      oscillator.type = 'sine'; oscillator.frequency.value = Math.round(frequency * 2.6); gain.gain.value = 0.025
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillatorRef.current = oscillator; setSoundOn(true)
    } catch { useSystemStore.getState().notify('THE TRANSMITTER WOULD NOT WAKE UP.') }
  }
  useEffect(() => { if (oscillatorRef.current) oscillatorRef.current.frequency.value = Math.round(frequency * 2.6) }, [frequency])
  useEffect(() => () => { oscillatorRef.current?.stop(); void audioRef.current?.close() }, [])
  const adjustFreq = (value: number) => { const next = Math.min(140, Math.max(70, value)); setFrequency(next); const nearest = stations.reduce((best, item, index) => Math.abs(item.freq - next) < Math.abs(stations[best].freq - next) ? index : best, 0); setStationIndex(nearest) }
  return <div className="room-view"><PageHeading eyebrow="ROOM 03 · TRANSMISSION & NON-RECEPTION" title={<>Signal <em>Room</em></>} detail="Turn the dial slowly. The signal gets shy when it knows you're listening." index="03" />
    <div className="signal-layout"><section className="signal-console"><div className="console-top"><CardLabel right={<span>FREQUENCY DRIFTS</span>}>RECEIVER / UNIT 8½</CardLabel><div className="frequency-display"><div className="freq-now"><span>MHz</span><strong>{frequency.toFixed(1)}</strong></div><span className="freq-label">TUNED TO<br /><b>{stations[stationIndex].name}</b></span><div className="freq-orbit"><div><Radio size={24} /></div></div></div></div><div className="wave-panel"><div className="wave-panel-head"><span><AudioLines size={15} /> LIVE WAVEFORM</span><span>GAIN: UNDISCLOSED</span></div><div className={`waveform ${soundOn ? 'wave-active' : ''}`} aria-label="Animated sound wave"><div className="wave-center" />{Array.from({ length: 45 }, (_, index) => <i key={index} style={{ '--bar': `${7 + ((index * 37 + index * index * 11) % 60)}%`, '--delay': `${(index % 9) * -0.17}s` } as React.CSSProperties} />)}</div><div className="frequency-ruler"><span>70.0</span><span>89.5</span><span>109.0</span><span>128.5</span><span>140.0</span></div><input aria-label="Tune radio frequency" className="frequency-slider" type="range" min="70" max="140" step="0.1" value={frequency} onChange={(event) => adjustFreq(Number(event.target.value))} /></div><div className="console-bottom"><div><span className="status-light" /> RECEIVER IS LISTENING</div><button className={`audio-toggle ${soundOn ? 'audio-on' : ''}`} onClick={toggleSound}>{soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}{soundOn ? 'SOUND ON · STOP' : 'SOUND MUTED · OPT IN'}</button></div></section>
      <aside className="transmission-card"><div className="transmission-top"><span><span className="status-light" /> INCOMING TRANSMISSION</span><span>CH {String(stationIndex + 1).padStart(2, '0')}</span></div><div className="message-mark">“</div><p className="transmission-text">{transmissions[messageIndex]}</p><div className="transmission-meta"><span>ORIGIN: <b>NOT ON FILE</b></span><span>LANGUAGE: <b>FAMILIAR-ISH</b></span><span>ARRIVAL: <b>RIGHT NOW</b></span></div><div className="transmission-controls"><button onClick={() => setMessageIndex((index) => (index + 1) % transmissions.length)}><span>TRY ANOTHER STATION</span><ArrowRight size={15} /></button></div><div className="transmission-stamp">UN<br />VERI<br />FIED</div></aside></div>
    <div className="station-row"><span className="station-label">KNOWN FREQUENCIES</span>{stations.map((station, index) => <button key={station.name} className={`station-chip ${stationIndex === index ? 'station-active' : ''}`} onClick={() => selectStation(index)}><span>0{index + 1}</span>{station.name}<span>{station.freq.toFixed(1)}</span></button>)}</div><div className="room-footnote"><span>LISTENER ADVISORY</span><p>No music is played here. Any sound you hear has been synthesized from the room itself.</p><span className="footnote-scribble">we think.</span></div>
  </div>
}

function OddityLab() {
  const [phenomenon, setPhenomenon] = useState(oddities.phenomena[0]); const [science, setScience] = useState(oddities.science[0]); const [probability, setProbability] = useState(oddities.probabilities[0]); const [swatch, setSwatch] = useState(swatches[0]); const [patternSeed, setPatternSeed] = useState(4)
  const random = <T,>(values: T[]) => values[Math.floor(Math.random() * values.length)]
  const shufflePattern = () => setPatternSeed((number) => number + 1)
  return <div className="room-view"><PageHeading eyebrow="ROOM 04 · LOW-CONFIDENCE SCIENCE" title={<>Oddity <em>Lab</em></>} detail="A handful of instruments that answer questions nobody asked." index="04" />
    <div className="oddity-grid">
      <section className="oddity-card color-card"><CardLabel right={<span>COLOR / 01</span>}>UNRELIABLE PIGMENT</CardLabel><div className="color-swatch" style={{ background: swatch.hex }}><span>#{swatch.hex.slice(1)}</span><span className="swatch-symbol">✳</span></div><div className="oddity-output"><strong>{swatch.name}</strong><span>THIS COLOR HAS NO KNOWN ALIBI.</span></div><button className="oddity-run" onClick={() => setSwatch(random(swatches))}>GENERATE A COLOR <ArrowRight size={14} /></button></section>
      <section className="oddity-card probability-card"><CardLabel right={<span>ODDS / 02</span>}>IMPOSSIBLE PROBABILITY</CardLabel><div className="probability-mark"><span>?</span><i>↗</i><b>LIKELY<br />ISH</b></div><p className="oddity-quote">“{probability}”</p><button className="oddity-run" onClick={() => setProbability(random(oddities.probabilities))}>RECALCULATE THE ODDS <ArrowRight size={14} /></button></section>
      <section className="oddity-card science-card"><CardLabel right={<span>RESULT / 03</span>}>QUESTIONABLE SCIENCE</CardLabel><div className="science-mark"><div className="beaker"><div className="beaker-liquid" /><span>✣</span></div><div className="science-lines"><i /><i /><i /><i /></div><span className="science-plus">+</span></div><div className="oddity-output"><span>RESULT #0{patternSeed % 9 + 1}</span><strong>{science}</strong></div><button className="oddity-run" onClick={() => setScience(random(oddities.science))}>REPEAT EXPERIMENT <ArrowRight size={14} /></button></section>
      <section className="oddity-card phenomenon-card"><CardLabel right={<span>EVENT / 04</span>}>PHENOMENON GENERATOR</CardLabel><div className="phenomenon-display"><span className="phenomenon-orbit">✳</span><span className="phenomenon-number">EVENT FILE / 00{patternSeed}</span><p>{phenomenon}</p><span className="phenomenon-note">OBSERVED BY NOBODY IN PARTICULAR</span></div><button className="oddity-run" onClick={() => setPhenomenon(random(oddities.phenomena))}>OBSERVE A PHENOMENON <ArrowRight size={14} /></button></section>
      <section className="oddity-card pattern-card"><CardLabel right={<span>IMAGE / 05</span>}>PATTERN WITH NO PURPOSE</CardLabel><div className={`pattern-art pattern-${patternSeed % 4}`} onClick={shufflePattern} role="img" aria-label="Click to generate an abstract pattern">{Array.from({ length: 13 }, (_, index) => <i key={index} style={{ '--p': index, '--turn': `${(index * 27 + patternSeed * 13) % 360}deg` } as React.CSSProperties} />)}<span className="pattern-center">✺</span></div><button className="oddity-run" onClick={shufflePattern}>DISTURB THE PATTERN <ArrowRight size={14} /></button></section>
    </div><div className="oddity-disclaimer"><span>LAB NOTE / 5 OF 5</span><p>Reproducibility is not currently part of the research program.</p><span className="lab-stamp">APPROVED<br />ISH</span></div>
  </div>
}

function Archive() {
  const discoveries = useSystemStore((state) => state.discoveries); const remove = useSystemStore((state) => state.removeDiscovery); const clear = useSystemStore((state) => state.clearDiscoveries)
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState('all')
  const filtered = discoveries.filter((item) => (filter === 'all' || item.kind === filter) && `${item.title} ${item.detail}`.toLowerCase().includes(query.toLowerCase()))
  const kinds = ['all', ...new Set(discoveries.map((item) => item.kind))]
  return <div className="room-view"><PageHeading eyebrow="CENTRAL RECORDS · HANDLE WITH CARE" title={<>The <em>Archive</em></>} detail="Everything you saved. Nothing has been independently verified." index="A0" />
    <div className="archive-toolbar"><div className="archive-count"><span className="archive-count-number">{String(discoveries.length).padStart(2, '0')}</span><span>FILED<br />DISCOVERIES</span></div><div className="archive-search"><Search size={16} /><input aria-label="Search archive" placeholder="Search the things you found..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>/</kbd></div><label className="filter-control"><span>FILTER</span><select value={filter} onChange={(event) => setFilter(event.target.value)}>{kinds.map((kind) => <option key={kind} value={kind}>{kind === 'all' ? 'All evidence' : kind}</option>)}</select><ChevronDown size={14} /></label>{discoveries.length > 0 && <button className="clear-archive" onClick={() => { if (window.confirm('Clear every saved discovery from this browser?')) clear() }}><Trash2 size={14} /> CLEAR FILES</button>}</div>
    {filtered.length ? <div className="archive-list">{filtered.map((item, index) => <article className="archive-item" key={item.id}><div className="archive-item-index">FILE<br />{String(discoveries.length - index).padStart(3, '0')}</div><div className="archive-item-content"><div className="archive-item-meta"><span className={`kind-tag kind-${item.kind}`}>{item.kind}</span><span>{new Date(item.createdAt).toLocaleString()}</span></div><h2>{item.title}</h2><p>{item.detail}</p></div><button className="delete-item" onClick={() => remove(item.id)} aria-label={`Delete ${item.title}`}><Trash2 size={16} /></button></article>)}</div> : <div className="archive-empty"><div className="archive-empty-icon"><FileText size={26} /></div><span>{discoveries.length === 0 ? 'THIS DRAWER IS SUPPOSED TO BE EMPTY.' : 'NO FILES MATCH THAT SEARCH.'}</span><p>{discoveries.length === 0 ? 'Visit a room and save something that seems unlikely.' : 'Try a different phrase or ask the drawer nicely.'}</p><NavLink to="/memory-lab">GO FIND SOMETHING <ArrowRight size={14} /></NavLink></div>}
    <div className="archive-bottom"><span>LOCAL RECORD ONLY</span><p>Filed on this device. The institution has not seen these records and would probably deny it if asked.</p><span><Eye size={14} /> EYES ON FILES: {discoveries.length === 0 ? 'NONE' : 'MAYBE'}</span></div>
  </div>
}

function About() {
  return <div className="room-view about-view"><PageHeading eyebrow="DOCUMENTATION / VERSION INCOMPLETE" title={<>About the <em>System</em></>} detail="A note about the institution, assembled from whatever paperwork remained." index="??" />
    <section className="about-manifesto"><div className="about-seal">D.I.O.<br /><span>✳</span></div><div><span className="eyebrow">DEPARTMENT OF IMPROBABLE OCCURRENCES</span><h2>We investigate things that are <em>probably</em> not happening.</h2><p>The Strange System is an experimental field station dedicated to small ruptures in the ordinary. We collect misremembered moments, inexplicable signals, oddly behaving objects and other reports that arrive with no return address.</p><p>Our work is rigorous in the way a dream is rigorous. Every instrument is fictional. Every result is generated here, on your device, with no machine learning, external service or suspiciously large budget.</p></div></section>
    <div className="about-columns"><section className="about-paper"><CardLabel right={<span>INTERNAL MEMO / 01</span>}>OPERATING PRINCIPLES</CardLabel><ol><li><span>01</span><p>Observe without making eye contact.</p></li><li><span>02</span><p>Record the impossible with an ordinary pen.</p></li><li><span>03</span><p>If a room appears where no room should be, report it to the nearest room.</p></li><li><span>04</span><p>Do not correct the clock unless it asks you to.</p></li></ol></section><section className="about-system"><CardLabel right={<span>DEVICE REPORT</span>}>SYSTEM INFORMATION</CardLabel><div className="about-system-art"><div className="about-orbit"><span>?</span></div><span>ONE (1) BUILDING<br />ZERO (0) EXITS CONFIRMED</span></div><dl><div><dt>INSTITUTION</dt><dd>D.I.O. / FIELD STATION 04</dd></div><div><dt>ESTABLISHED</dt><dd>APPROXIMATELY RECENTLY</dd></div><div><dt>FUNDING</dt><dd>WE FOUND A RECEIPT</dd></div><div><dt>VERSION</dt><dd>0.0.?.? / WORKING ENOUGH</dd></div></dl></section></div>
    <section className="about-disclaimer"><span>THE VERY SMALL PRINT</span><p>This is a fictional art experience. It does not detect real anomalies, manipulate real memories, tune into real transmissions or provide scientific evidence of anything. Any resemblance to actual phenomena is a coincidence which we would like to study at a later date.</p><span>DOCUMENT LAST UPDATED: WHEN SOMEONE ASKED</span></section>
  </div>
}

function NotFound() { return <div className="not-found"><span className="eyebrow">ERROR 404 · THIS ROOM WASN'T HERE A MOMENT AGO</span><h1>Wrong <em>door.</em></h1><p>You may have arrived early. Or the room may have arrived late.</p><NavLink to="/">RETURN TO ENTRY <ArrowLeft size={15} /></NavLink><div className="not-found-shape">?</div></div> }

function Toast() {
  const toast = useSystemStore((state) => state.toast); const dismiss = useSystemStore((state) => state.dismissToast)
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(dismiss, 3400); return () => window.clearTimeout(timer) }, [toast, dismiss])
  return <AnimatePresence>{toast && <motion.div className="toast" role="status" initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}><span className="toast-icon">✳</span><span>{toast}</span><button onClick={dismiss} aria-label="Dismiss notification"><X size={15} /></button></motion.div>}</AnimatePresence>
}

export default App
