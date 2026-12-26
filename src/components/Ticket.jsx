import { useState } from 'react'
import { FiDownload } from 'react-icons/fi'
import { PLAN_STEPS } from '../lib/content'
import { saveTicket } from '../lib/ticketImage'

export default function Ticket({ creator, partner, details, theme }) {
  const [message, setMessage] = useState('')

  const save = async () => {
    setMessage('')
    try {
      await saveTicket({ creator, partner, details, theme })
    } catch (error) {
      if (error.name === 'AbortError') return
      console.error('Le ticket n’a pas pu être enregistré.', error)
      setMessage('L’image n’a pas pu être créée. Fais une capture d’écran pour garder ton ticket.')
    }
  }

  return (
    <>
      <article className="ticket">
        <header>
          <p>Bon pour un moment ensemble</p>
          <h2>{creator} &amp; {partner}</h2>
        </header>
        <dl>
          {PLAN_STEPS.map(({ answer, label }) => (
            <div key={answer}>
              <dt>{label}</dt>
              <dd>{details[answer]}</dd>
            </div>
          ))}
        </dl>
        <p className="ticket-sign">J’ai hâte !</p>
      </article>
      <button className="btn quiet" onClick={save} type="button"><FiDownload aria-hidden="true" /> Garder le ticket en image</button>
      {message && <p role="alert">{message}</p>}
    </>
  )
}
