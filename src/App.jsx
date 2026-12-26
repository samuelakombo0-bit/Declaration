import { useEffect, useState } from 'react'
import Creator from './components/Creator'
import Home from './components/Home'
import Reader from './components/Reader'
import Ticket from './components/Ticket'
import { DEFAULT_PLAN, DEMO, OCCASIONS, THEMES } from './lib/content'
import { readLocation } from './lib/link'
import { themeStyle } from './lib/theme'
import './App.css'

const DRAFT_KEY = 'chaudaucoeur:brouillon'

const occasionDefaults = (key) => {
  const { theme, music, ask, question } = OCCASIONS[key]
  return { occasion: key, theme, music, ask, question }
}

const blankForm = () => ({
  ...occasionDefaults('amour'),
  creator: '',
  partner: '',
  creatorPhone: '',
  partnerPhone: '',
  pages: ['', '', '', '', ''],
  flowers: ['', '', '', '', ''],
  message: '',
  signature: '',
  openAt: '',
  plan: DEFAULT_PLAN,
})

function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY))
    if (draft && OCCASIONS[draft.occasion]) return { ...blankForm(), ...draft }
  } catch (error) {
    console.error('Le brouillon n’a pas pu être lu.', error)
  }
  return blankForm()
}

const isWritten = (form) => Boolean(form.partner || form.message || form.pages.some(Boolean) || form.flowers.some(Boolean))

export default function App() {
  const [initial] = useState(readLocation)
  const [view, setView] = useState(initial.view)
  const [form, setForm] = useState(readDraft)
  const [step, setStep] = useState(0)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const reload = () => window.location.reload()
    window.addEventListener('hashchange', reload)
    return () => window.removeEventListener('hashchange', reload)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form))
    } catch (error) {
      console.error('Le brouillon n’a pas pu être enregistré.', error)
    }
  }, [form])

  const leaveLink = () => window.history.replaceState(null, '', window.location.pathname + window.location.search)

  const write = ({ occasion, ...changes } = {}) => {
    leaveLink()
    setForm((current) => ({ ...current, ...(occasion && occasion !== current.occasion ? occasionDefaults(occasion) : {}), ...changes }))
    setStep(0)
    setView('create')
  }

  // Une réponse commence sur une feuille blanche, sans toucher aux réglages personnels.
  const startFresh = (changes = {}) => {
    setForm((current) => ({ ...blankForm(), creator: current.creator, creatorPhone: current.creatorPhone, ...changes }))
    leaveLink()
    setStep(0)
    setView('create')
  }

  const openPreview = (letter, origin) => {
    setPreview({ letter, origin })
    setView('preview')
  }

  const goHome = () => {
    leaveLink()
    window.scrollTo(0, 0)
    setView('home')
  }

  if (view === 'create') {
    return <Creator form={form} onChange={setForm} onHome={goHome} onPreview={(letter) => openPreview(letter, 'create')} onReset={() => startFresh()} onStep={setStep} step={step} />
  }
  if (view === 'preview') {
    const leave = () => setView(preview.origin)
    return <Reader letter={preview.letter} onExit={leave} onWriteBack={() => (preview.origin === 'home' ? write() : leave())} preview />
  }
  if (view === 'read') {
    const writeBack = (changes) => {
      if (!changes) return write()
      if (isWritten(form) && !window.confirm('Tu as déjà une lettre en cours. La remplacer par ta réponse ?')) return undefined
      return startFresh({ ...occasionDefaults(initial.letter.o), ask: false, ...changes })
    }
    return <Reader letter={initial.letter} onWriteBack={writeBack} />
  }
  if (view === 'reply') {
    const { c, p, d, t } = initial.reply
    return (
      <div className="reader" style={themeStyle(THEMES[t])}>
        <main className="reader-stage">
          <section>
            <h1>{p} a dit oui !</h1>
            <Ticket creator={c} details={d} partner={p} theme={THEMES[t]} />
            <button className="btn primary" onClick={() => startFresh()} type="button">Écrire une autre lettre</button>
          </section>
        </main>
      </div>
    )
  }
  if (view === 'broken') {
    return (
      <div className="reader" style={themeStyle(THEMES[0])}>
        <main className="reader-stage">
          <section className="question">
            <h1>Cette lettre s’est perdue en route.</h1>
            <p>Le lien est incomplet. Demande à la personne de te le renvoyer en entier.</p>
            <button className="btn quiet" onClick={goHome} type="button">Aller à l’accueil</button>
          </section>
        </main>
      </div>
    )
  }
  return <Home hasDraft={isWritten(form)} onDemo={() => openPreview(DEMO, 'home')} onWrite={write} />
}
