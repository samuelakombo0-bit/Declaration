import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiSend, FiVolume2, FiVolumeX, FiX } from 'react-icons/fi'
import { OCCASIONS, PLAN_STEPS, REACTIONS, THEMES } from '../lib/content'
import { formatDay, openingDate, replyUrl, whatsappUrl } from '../lib/link'
import { themeStyle } from '../lib/theme'
import { useMusic } from '../lib/useMusic'
import Bouquet from './Bouquet'
import Envelope from './Envelope'
import Ticket from './Ticket'

const SOFT_ANSWERS = {
  talk: {
    title: 'C’est une belle réponse.',
    body: 'Prendre le temps d’en parler, c’est déjà beaucoup. Tu peux envoyer ce message, ou écrire le tien.',
    message: 'J’ai lu ta lettre, merci pour tes mots. J’aimerais qu’on en parle avant de te répondre.',
  },
  no: {
    title: 'Merci de l’avoir lue jusqu’au bout.',
    body: 'Tu as le droit de dire non, et tu ne dois aucune explication. Si tu veux, voici un message tout en douceur.',
    message: 'J’ai lu ta lettre et tes mots m’ont fait plaisir. Ma réponse est non, mais merci d’avoir osé me l’écrire.',
  },
}

function Countdown({ date, onReady }) {
  const [left, setLeft] = useState(() => date - Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = date - Date.now()
      setLeft(next)
      if (next <= 0) onReady()
    }, 1000)
    return () => window.clearInterval(timer)
  }, [date, onReady])
  const seconds = Math.max(0, Math.floor(left / 1000))
  const parts = [
    [Math.floor(seconds / 86400), 'jours'],
    [Math.floor(seconds / 3600) % 24, 'heures'],
    [Math.floor(seconds / 60) % 60, 'min'],
    [seconds % 60, 's'],
  ]
  return (
    <div className="countdown" role="timer">
      {parts.map(([value, unit]) => <span key={unit}><b>{value}</b>{unit}</span>)}
    </div>
  )
}

function Petals() {
  return (
    <div aria-hidden="true" className="petals-fall">
      {Array.from({ length: 18 }, (_, index) => (
        <i key={index} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${(index % 6) * 0.22}s`, '--drift': `${((index * 53) % 160) - 80}px` }} />
      ))}
    </div>
  )
}

function SendButton({ href, preview, children, onSent }) {
  if (preview) return <p className="note">Aperçu : ici, sa réponse s’ouvrira dans WhatsApp, prête à t’être envoyée.</p>
  return <a className="btn whatsapp" href={href} onClick={onSent} rel="noreferrer" target="_blank"><FiSend aria-hidden="true" /> {children}</a>
}

export default function Reader({ letter, preview, onExit, onWriteBack }) {
  const theme = THEMES[letter.t]
  const occasion = OCCASIONS[letter.o]
  const pages = letter.pages.map((body, index) => ({ body, title: occasion.pages[index].title })).filter(({ body }) => body)
  const flow = [
    ...pages.map((_, index) => `page-${index}`),
    ...(letter.f.length ? ['bouquet'] : []),
    ...(letter.k ? ['letter'] : []),
    letter.q ? 'question' : 'react',
  ]

  const [opening, setOpening] = useState(false)
  const [phase, setPhase] = useState('sealed')
  const [locked, setLocked] = useState(() => Boolean(letter.d) && openingDate(letter.d) > new Date())
  const [date] = useState(() => openingDate(letter.d)?.getTime())
  const [unlock] = useState(() => () => setLocked(false))
  const [bloomed, setBloomed] = useState(false)
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState({})
  const [message, setMessage] = useState('')
  const { playing, start, stop } = useMusic()
  const stage = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    window.scrollTo(0, 0)
    if (phase !== 'sealed') stage.current?.focus({ preventScroll: true })
  }, [phase, step])

  const position = flow.indexOf(phase)
  const next = () => setPhase(flow[position + 1])
  const back = () => setPhase(flow[position - 1])

  const open = () => {
    setOpening(true)
    if (letter.mu) start(letter.mu)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => setPhase(flow[0]), calm ? 200 : 2300)
  }

  const choose = (option) => {
    setDetails((current) => ({ ...current, [PLAN_STEPS[step].answer]: option }))
    if (step + 1 < PLAN_STEPS.length) setStep(step + 1)
    else setPhase('ticket')
  }

  const answerSoftly = (kind) => {
    setMessage(SOFT_ANSWERS[kind].message)
    setPhase(kind)
  }

  const yesMessage = () => {
    const link = replyUrl({ c: letter.c, p: letter.p, d: details, t: letter.t })
    const lines = PLAN_STEPS.map(({ answer, label }) => `${label} : ${details[answer]}`).join('\n')
    return `${letter.c}, c’est oui !\n\n${lines}\n\nNotre ticket :\n${link}`
  }

  const nav = (canGoOn = true, label = 'La suite') => (
    <div className="reader-nav">
      {position > 0 ? <button aria-label="Page précédente" className="btn quiet round" onClick={back} type="button"><FiArrowLeft aria-hidden="true" /></button> : <span />}
      <button className={`btn ${canGoOn ? 'primary' : 'quiet'}`} onClick={next} type="button">{canGoOn ? label : 'Passer'} <FiArrowRight aria-hidden="true" /></button>
    </div>
  )

  const page = phase.startsWith('page-') ? pages[Number(phase.slice(5))] : null
  const soft = SOFT_ANSWERS[phase]

  return (
    <div className="reader" style={themeStyle(theme)}>
      <header className="reader-bar">
        {preview && <button className="btn quiet" onClick={onExit} type="button"><FiX aria-hidden="true" /> Quitter l’aperçu</button>}
        {letter.mu > 0 && phase !== 'sealed' && (
          <button aria-label={playing ? 'Couper la musique' : 'Remettre la musique'} className="btn quiet round music" onClick={() => (playing ? stop() : start(letter.mu))} type="button">
            {playing ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
          </button>
        )}
      </header>

      {position >= 0 && flow.length > 1 && (
        <div aria-label={`Partie ${position + 1} sur ${flow.length}`} className="progress" role="img">
          {flow.map((item, index) => <i className={index <= position ? 'done' : ''} key={item} />)}
        </div>
      )}

      <main className="reader-stage" key={`${phase}-${step}`} ref={stage} tabIndex={-1}>
        {phase === 'sealed' && (
          <section className="sealed">
            <h1 className={opening ? 'is-leaving' : ''}>{letter.p}, {letter.c} t’a écrit une lettre.</h1>
            <Envelope from={letter.c} onOpen={locked ? undefined : open} opening={opening} to={letter.p} />
            {locked ? (
              <>
                <p>Elle restera scellée jusqu’au {formatDay(letter.d)}. Garde bien le lien.</p>
                <Countdown date={date} onReady={unlock} />
                {preview && <button className="btn quiet" onClick={unlock} type="button">Ouvrir quand même (aperçu)</button>}
              </>
            ) : (
              <p className={opening ? 'is-hidden' : ''}>Installe-toi bien, puis touche le sceau.</p>
            )}
          </section>
        )}

        {page && (
          <section>
            <article className="paper">
              <h1>{page.title}</h1>
              <p className="paper-text">{page.body}</p>
            </article>
            {nav()}
          </section>
        )}

        {phase === 'bouquet' && (
          <section>
            <h1>Un bouquet, rien que pour toi</h1>
            <Bouquet onAllOpen={() => setBloomed(true)} phrases={letter.f} />
            {nav(bloomed)}
          </section>
        )}

        {phase === 'letter' && (
          <section>
            <article className="paper long">
              <h1>{letter.p},</h1>
              <p className="paper-text">{letter.k}</p>
              <p className="signature">{letter.s}</p>
            </article>
            {nav()}
          </section>
        )}

        {phase === 'question' && (
          <section className="question">
            <p>{letter.p}, une dernière chose.</p>
            <h1>{letter.q}</h1>
            <div className="answers">
              <button className="btn primary" onClick={() => { setStep(0); setPhase('plan') }} type="button">Oui, avec plaisir</button>
              <button className="btn quiet" onClick={() => answerSoftly('talk')} type="button">On en parle d’abord ?</button>
              <button className="btn quiet" onClick={() => answerSoftly('no')} type="button">Non, mais merci</button>
            </div>
            <p className="note">Réponds comme tu le sens. Rien n’est envoyé sans toi.</p>
          </section>
        )}

        {phase === 'plan' && (
          <section className="plan">
            {step === 0 && <Petals />}
            <p>{step === 0 ? 'Quelle joie ! Choisissons le moment.' : `Encore ${PLAN_STEPS.length - step} choix`}</p>
            <h1>{PLAN_STEPS[step].question}</h1>
            <div className="options">
              {letter.plan[PLAN_STEPS[step].key].map((option) => <button key={option} onClick={() => choose(option)} type="button">{option}</button>)}
            </div>
            <button className="btn quiet" onClick={() => (step ? setStep(step - 1) : setPhase('question'))} type="button"><FiArrowLeft aria-hidden="true" /> Retour</button>
          </section>
        )}

        {phase === 'ticket' && (
          <section>
            <h1>C’est noté !</h1>
            <Ticket creator={letter.c} details={details} partner={letter.p} theme={theme} />
            <SendButton href={preview ? '' : whatsappUrl(letter.w, yesMessage())} onSent={() => setPhase('end')} preview={preview}>Envoyer mon oui à {letter.c}</SendButton>
            {preview && <button className="btn quiet" onClick={() => setPhase('end')} type="button">Voir la fin</button>}
          </section>
        )}

        {(soft || phase === 'react') && (
          <section className="respond">
            <h1>{soft ? soft.title : `Dis à ${letter.c} ce que ça t’a fait.`}</h1>
            <p>{soft ? soft.body : 'Un petit mot suffit. Choisis-en un, ou écris le tien.'}</p>
            {!soft && (
              <div className="chips">
                {REACTIONS.map((reaction) => <button aria-pressed={message === reaction} className="chip" key={reaction} onClick={() => setMessage(reaction)} type="button">{reaction}</button>)}
              </div>
            )}
            <label className="sr-only" htmlFor="answer">Ton message</label>
            <textarea id="answer" maxLength={400} onChange={(event) => setMessage(event.target.value)} placeholder="Ton message…" rows={4} value={message} />
            {(preview || message.trim()) && (
              <SendButton href={preview ? '' : whatsappUrl(letter.w, `${letter.c}, ${message.trim()}`)} onSent={() => setPhase('end')} preview={preview}>Envoyer à {letter.c}</SendButton>
            )}
            <div className="row">
              {soft && <button className="btn quiet" onClick={() => setPhase('question')} type="button">Changer ma réponse</button>}
              <button className="btn quiet" onClick={() => setPhase('end')} type="button">{preview ? 'Voir la fin' : 'Terminer sans envoyer'}</button>
            </div>
          </section>
        )}

        {phase === 'end' && (
          <section className="question">
            <h1>Et toi, à qui penses-tu ?</h1>
            <p>Quelqu’un, quelque part, serait heureux de recevoir tes mots.</p>
            <div className="answers">
              <button className="btn primary" onClick={() => onWriteBack()} type="button">Écrire une lettre</button>
              {!preview && <button className="btn quiet" onClick={() => onWriteBack({ creator: letter.p, partner: letter.c, partnerPhone: letter.w })} type="button">Répondre à {letter.c} par une lettre</button>}
              <button className="btn quiet" onClick={() => { setOpening(false); setPhase('sealed') }} type="button">Relire la lettre</button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
