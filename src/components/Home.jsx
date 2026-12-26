import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { BRAND, OCCASIONS } from '../lib/content'
import { nextValentine } from '../lib/link'
import Envelope from './Envelope'

export default function Home({ onWrite, onDemo, hasDraft }) {
  const [valentine] = useState(nextValentine)
  const showValentine = valentine.days <= 60

  return (
    <div className="home">
      <section className="hero">
        <header className="topbar">
          <span className="brand">{BRAND}</span>
          <button className="btn quiet" onClick={() => onWrite()} type="button">{hasDraft ? 'Reprendre ma lettre' : 'Écrire'}</button>
        </header>
        <div className="hero-body">
          <div className="hero-copy">
            <h1>Quelqu’un mérite de lire ce que tu ressens.</h1>
            <p>Écris une lettre qui s’ouvre comme une vraie, avec un sceau à briser et des fleurs à faire éclore. Envoie-la en un lien sur WhatsApp.</p>
            <div className="row">
              <button className="btn primary" onClick={() => onWrite()} type="button">Écrire ma lettre</button>
              <button className="btn quiet" onClick={onDemo} type="button">Lire un exemple</button>
            </div>
          </div>
          <div className="hero-envelope">
            <Envelope from="♥" label="Ouvrir la lettre d’exemple" onOpen={onDemo} to="toi" />
            <p>Celle-ci est pour toi. Brise le sceau.</p>
          </div>
        </div>
      </section>

      <section className="who">
        <h2>À qui penses-tu, là, maintenant ?</h2>
        <ul>
          {Object.entries(OCCASIONS).map(([key, occasion]) => (
            <li key={key}>
              <button onClick={() => onWrite({ occasion: key })} type="button">
                <strong>{occasion.name}</strong>
                <span>{occasion.invite}</span>
                <FiArrowRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {showValentine && (
        <section className="valentine">
          <p className="valentine-count">{valentine.days === 0 ? 'C’est aujourd’hui' : `J-${valentine.days}`}</p>
          <div>
            <h2>{valentine.days === 0 ? 'Bonne' : 'La'} <span className="nowrap">Saint-Valentin</span>{valentine.days > 0 && ' approche'}</h2>
            <p>{valentine.days === 0 ? 'Il est encore temps d’écrire quelques mots.' : 'Écris ta lettre maintenant, à tête reposée. Elle restera scellée jusqu’au 14\u00a0février.'}</p>
            <button className="btn primary" onClick={() => onWrite({ occasion: 'couple', openAt: valentine.days ? valentine.day : '' })} type="button">Préparer ma lettre</button>
          </div>
        </section>
      )}

      <section className="help">
        <h2>Tu ne sais pas quoi écrire ?</h2>
        <p>On te donne le début des phrases, tu écris la suite. Un vrai souvenir, même tout petit, touchera plus que de grands mots.</p>
        <blockquote>« {OCCASIONS.amitie.pages[2].starters[1]}<span>…</span> »</blockquote>
        <button className="btn primary" onClick={() => onWrite({ occasion: 'amitie' })} type="button">Continuer cette phrase</button>
      </section>

      <footer>
        <strong>{BRAND}</strong>
        <p>Gratuit et sans compte. Ta lettre voyage dans le lien lui-même : elle n’est enregistrée sur aucun serveur, et toute personne qui a le lien peut la lire.</p>
      </footer>
    </div>
  )
}
