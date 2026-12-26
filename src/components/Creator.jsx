import { useEffect, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiCheck, FiCopy, FiEye, FiPlay, FiPlus, FiSend, FiSquare } from 'react-icons/fi'
import { BRAND, FLOWER_IDEAS, MUSIC, OCCASIONS, PLAN_STEPS, THEMES } from '../lib/content'
import { formatDay, letterUrl, normalizeLetter, normalizePhone, openingDate, toDay, whatsappUrl } from '../lib/link'
import { themeStyle } from '../lib/theme'
import { useMusic } from '../lib/useMusic'
import Envelope from './Envelope'

const STEP_NAMES = ['Pour qui', 'Tes mots', 'L’envoi']

function toLetter(form) {
  return normalizeLetter({
    v: 2,
    o: form.occasion,
    c: form.creator,
    p: form.partner,
    w: normalizePhone(form.creatorPhone),
    t: form.theme,
    mu: form.music,
    d: form.openAt,
    q: form.ask ? form.question : '',
    pages: form.pages,
    f: form.flowers,
    k: form.message,
    s: form.signature,
    plan: form.plan,
  })
}

function PlanEditor({ step, chosen, onChange }) {
  const [custom, setCustom] = useState('')
  const options = [...new Set([...step.options, ...chosen])]
  const add = (event) => {
    event.preventDefault()
    const value = custom.trim()
    if (value && !chosen.includes(value)) onChange([...chosen, value])
    setCustom('')
  }
  return (
    <fieldset>
      <legend>{step.title}</legend>
      <div className="chips">
        {options.map((option) => (
          <button aria-pressed={chosen.includes(option)} className="chip" key={option} onClick={() => onChange(chosen.includes(option) ? chosen.filter((item) => item !== option) : [...chosen, option])} type="button">{option}</button>
        ))}
      </div>
      <form className="add" onSubmit={add}>
        <input aria-label={`Autre choix : ${step.title}`} maxLength={40} onChange={(event) => setCustom(event.target.value)} placeholder="Autre idée" value={custom} />
        <button aria-label="Ajouter" className="btn quiet round" type="submit"><FiPlus aria-hidden="true" /></button>
      </form>
    </fieldset>
  )
}

export default function Creator({ form, onChange, step, onStep, onHome, onPreview, onReset }) {
  const [tab, setTab] = useState(0)
  const [error, setError] = useState('')
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState('')
  const [today] = useState(() => toDay(new Date()))
  const { playing, start, stop } = useMusic()
  const occasion = OCCASIONS[form.occasion]
  const theme = THEMES[form.theme]
  const hasWords = form.pages.some((page) => page.trim()) || form.message.trim() || form.flowers.some((flower) => flower.trim())

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  const update = (changes) => {
    setLink('')
    setError('')
    onChange({ ...form, ...changes })
  }
  const field = (name) => ({ id: name, value: form[name], onChange: (event) => update({ [name]: event.target.value }) })
  const replaceAt = (list, index, value) => list.map((item, position) => (position === index ? value : item))

  const chooseOccasion = (key) => {
    const next = OCCASIONS[key]
    update({ occasion: key, theme: next.theme, music: next.music, ask: next.ask, question: next.question })
  }

  const problem = (target) => {
    if (target > 0 && (!form.creator.trim() || !form.partner.trim())) return [0, 'Il manque un prénom : le tien ou le sien.']
    if (target > 1 && !hasWords) return [1, 'Écris au moins une page, une fleur ou une lettre.']
    if (target > 1 && form.ask && !form.question.trim()) return [1, 'Écris ta question, ou désactive-la.']
    if (target > 1 && form.ask && PLAN_STEPS.some(({ key }) => !form.plan[key].length)) return [1, 'Garde au moins un choix pour le lieu, le jour, le moment et l’ambiance.']
    if (target > 2 && form.openAt && openingDate(form.openAt) < openingDate(today)) return [2, 'La date d’ouverture est déjà passée.']
    return null
  }

  const goTo = (target) => {
    const found = problem(target)
    if (found) {
      onStep(found[0])
      setError(found[1])
      return false
    }
    setError('')
    if (target < 3) onStep(target)
    return true
  }

  const seal = () => {
    if (!goTo(3)) return
    setLink(letterUrl(toLetter(form)))
    setCopied('')
    window.setTimeout(() => document.getElementById('ready')?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  const preview = () => {
    if (goTo(3)) {
      stop()
      onPreview(toLetter(form))
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied('Lien copié')
    } catch (clipboardError) {
      console.error('La copie automatique est indisponible.', clipboardError)
      document.getElementById('link')?.select()
      setCopied('Lien sélectionné, copie-le')
    }
  }

  const shareText = `Coucou ${form.partner.trim()}, je t’ai écrit une lettre. ${form.openAt > today ? `Elle s’ouvrira le ${formatDay(form.openAt)}` : 'Prends une minute au calme pour l’ouvrir'} :\n${link}`
  const tabs = [...occasion.pages.map((page) => page.title), 'Le bouquet', 'La lettre', 'La question']
  const filled = [...form.pages.map((page) => Boolean(page.trim())), form.flowers.some((flower) => flower.trim()), Boolean(form.message.trim()), form.ask]
  const pagePrompt = occasion.pages[tab]

  return (
    <div className="creator" style={themeStyle(theme)}>
      <header className="topbar">
        <button className="brand" onClick={onHome} type="button">{BRAND}</button>
        <button className="btn quiet" onClick={preview} type="button"><FiEye aria-hidden="true" /> Aperçu</button>
      </header>
      <nav aria-label="Étapes" className="steps">
        {STEP_NAMES.map((name, index) => (
          <button aria-current={index === step ? 'step' : undefined} key={name} onClick={() => goTo(index)} type="button"><b>{index + 1}</b> {name}</button>
        ))}
      </nav>

      <main className={`creator-body step-${step}`}>
        {step !== 1 && (
          <div className="creator-object">
            <Envelope from={form.creator} to={form.partner} />
          </div>
        )}

        {step === 0 && (
          <section className="sheet">
            <h1>À qui écris-tu ?</h1>
            <div className="two">
              <div><label htmlFor="partner">Son prénom</label><input autoComplete="off" maxLength={30} {...field('partner')} /></div>
              <div><label htmlFor="creator">Ton prénom</label><input autoComplete="given-name" maxLength={30} {...field('creator')} /></div>
            </div>
            <fieldset>
              <legend>C’est pour…</legend>
              <div className="occasions">
                {Object.entries(OCCASIONS).map(([key, item]) => (
                  <button aria-pressed={form.occasion === key} key={key} onClick={() => chooseOccasion(key)} type="button">{item.name}</button>
                ))}
              </div>
            </fieldset>
          </section>
        )}

        {step === 1 && (
          <section className="words">
            <h1>Tes mots pour {form.partner.trim()}</h1>
            <p>Remplis seulement ce qui t’inspire. Les pages vides ne seront pas envoyées.</p>
            <div className="word-tabs">
              {tabs.map((name, index) => (
                <button aria-pressed={tab === index} key={name} onClick={() => setTab(index)} type="button">{filled[index] && <FiCheck aria-label="Rempli" />}{name}</button>
              ))}
            </div>

            {tab < 5 && (
              <div className="paper editable">
                <h2><label htmlFor="page">{pagePrompt.title}</label></h2>
                <p>{pagePrompt.hint}</p>
                <textarea id="page" maxLength={220} onChange={(event) => update({ pages: replaceAt(form.pages, tab, event.target.value) })} placeholder={`${pagePrompt.starters[0].trim()}…`} rows={5} value={form.pages[tab]} />
                <p className="count">{form.pages[tab].length} / 220</p>
                {!form.pages[tab] && (
                  <div className="chips">
                    {pagePrompt.starters.map((starter) => (
                      <button className="chip" key={starter} onClick={() => { update({ pages: replaceAt(form.pages, tab, starter) }); document.getElementById('page')?.focus() }} type="button">{starter.trim()}…</button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 5 && (
              <div className="paper editable">
                <h2>Le bouquet</h2>
                <p>Chaque fleur cache une petite chose que tu aimes chez {form.partner.trim()}.</p>
                {form.flowers.map((flower, index) => (
                  <input aria-label={`Fleur ${index + 1}`} key={index} maxLength={50} onChange={(event) => update({ flowers: replaceAt(form.flowers, index, event.target.value) })} placeholder={`Fleur ${index + 1}`} value={flower} />
                ))}
                {form.flowers.some((flower) => !flower.trim()) && (
                  <div className="chips">
                    {FLOWER_IDEAS.filter((idea) => !form.flowers.includes(idea)).map((idea) => (
                      <button className="chip" key={idea} onClick={() => update({ flowers: replaceAt(form.flowers, form.flowers.findIndex((flower) => !flower.trim()), idea) })} type="button">{idea}</button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 6 && (
              <div className="paper editable">
                <h2><label htmlFor="message">{form.partner.trim()},</label></h2>
                <p>Le cœur de ta lettre. Écris comme tu parles.</p>
                <textarea maxLength={700} placeholder="Ce que je n’arrive pas à dire à voix haute, c’est que…" rows={9} {...field('message')} />
                <p className="count">{form.message.length} / 700</p>
                <label htmlFor="signature">Signature</label>
                <input className="hand" maxLength={30} placeholder={form.creator} {...field('signature')} />
              </div>
            )}

            {tab === 7 && (
              <div className="paper editable">
                <h2>La question</h2>
                <label className="check"><input checked={form.ask} onChange={(event) => update({ ask: event.target.checked })} type="checkbox" /> Terminer par une invitation</label>
                {form.ask ? (
                  <>
                    <label className="sr-only" htmlFor="question">Ta question</label>
                    <input maxLength={90} {...field('question')} />
                    <p>{form.partner.trim()} pourra répondre oui, « on en parle d’abord » ou non. Après un oui, place au choix du moment :</p>
                    {PLAN_STEPS.map((planStep) => <PlanEditor chosen={form.plan[planStep.key]} key={planStep.key} onChange={(value) => update({ plan: { ...form.plan, [planStep.key]: value } })} step={planStep} />)}
                  </>
                ) : (
                  <p>Sans question, {form.partner.trim()} pourra simplement te dire ce que ta lettre lui a fait.</p>
                )}
              </div>
            )}

            {tab < tabs.length - 1 && <button className="btn quiet" onClick={() => setTab(tab + 1)} type="button">Page suivante : {tabs[tab + 1]}</button>}
          </section>
        )}

        {step === 2 && (
          <section className="sheet">
            <h1>Prépare l’envoi</h1>
            <fieldset>
              <legend>Le papier</legend>
              <div className="papers">
                {THEMES.map((item, index) => (
                  <button aria-pressed={form.theme === index} key={item.name} onClick={() => update({ theme: index })} type="button">
                    <span aria-hidden="true" style={{ background: item.ground }}><i style={{ background: item.env }} /><i style={{ background: item.seal }} /></span>{item.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>La musique</legend>
              <div className="chips">
                {MUSIC.map(({ value, name }) => (
                  <button aria-pressed={form.music === value} className="chip" key={value} onClick={() => { update({ music: value }); if (playing) start(value) }} type="button">{name}</button>
                ))}
                {form.music > 0 && <button className="chip listen" onClick={() => (playing ? stop() : start(form.music))} type="button">{playing ? <><FiSquare aria-hidden="true" /> Arrêter</> : <><FiPlay aria-hidden="true" /> Écouter</>}</button>}
              </div>
            </fieldset>
            <div className="two">
              <div>
                <label htmlFor="openAt">S’ouvre le <small>(facultatif)</small></label>
                <input min={today} type="date" {...field('openAt')} />
              </div>
              <div>
                <label htmlFor="creatorPhone">Ton WhatsApp <small>(pour sa réponse)</small></label>
                <input autoComplete="tel" inputMode="tel" placeholder="06 123 4567" type="tel" {...field('creatorPhone')} />
              </div>
              <div>
                <label htmlFor="partnerPhone">Son WhatsApp <small>(facultatif)</small></label>
                <input autoComplete="off" inputMode="tel" placeholder="05 123 4567" type="tel" {...field('partnerPhone')} />
              </div>
            </div>
            <p className="note">Congo-Brazzaville : le +242 s’ajoute tout seul. Ailleurs, commence par l’indicatif du pays. Ton numéro est inclus dans le lien ; le sien ne l’est pas.</p>
            {link && (
              <div className="ready" id="ready">
                <h2>Ta lettre est scellée.</h2>
                <a className="btn whatsapp" href={whatsappUrl(form.partnerPhone, shareText)} rel="noreferrer" target="_blank"><FiSend aria-hidden="true" /> Envoyer sur WhatsApp</a>
                <label className="sr-only" htmlFor="link">Lien de la lettre</label>
                <input id="link" readOnly value={link} />
                <div className="row">
                  <button className="btn quiet" onClick={copy} type="button"><FiCopy aria-hidden="true" /> {copied || 'Copier le lien'}</button>
                  <button className="btn quiet" onClick={onReset} type="button">Écrire à quelqu’un d’autre</button>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <div className="creator-foot">
        {error && <p role="alert">{error}</p>}
        <div>
          <button className="btn quiet" onClick={() => (step ? onStep(step - 1) : onHome())} type="button"><FiArrowLeft aria-hidden="true" /> Retour</button>
          {step < 2 && <button className="btn primary" onClick={() => goTo(step + 1)} type="button">Continuer <FiArrowRight aria-hidden="true" /></button>}
          {step === 2 && !link && <button className="btn primary" onClick={seal} type="button">Sceller ma lettre</button>}
        </div>
      </div>
    </div>
  )
}
