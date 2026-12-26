function SealHalf({ side, letter }) {
  return <span aria-hidden="true" className={`seal-half seal-${side}`}><span>{letter}</span></span>
}

// `onOpen` rend le sceau cliquable ; sans lui, l'enveloppe est un simple aperçu.
export default function Envelope({ to, from, opening = false, onOpen, label }) {
  const initial = Array.from(from || '')[0]?.toUpperCase() || '♥'
  const seal = (
    <>
      <SealHalf letter={initial} side="left" />
      <SealHalf letter={initial} side="right" />
    </>
  )
  return (
    <div className={`envelope ${opening ? 'is-opening' : ''}`}>
      <div className="envelope-back" />
      <div aria-hidden="true" className="envelope-letter"><i /><i /><i /></div>
      <svg aria-hidden="true" className="envelope-pocket" preserveAspectRatio="none" viewBox="0 0 300 200">
        <path d="M0 6 L150 118 L300 6 V194 Q300 200 294 200 H6 Q0 200 0 194Z" fill="var(--env)" />
        <path d="M2 198 L122 97 M298 198 L178 97" stroke="var(--env-dark)" strokeWidth="1.5" />
      </svg>
      <p className="envelope-to">Pour {to || '…'}</p>
      <svg aria-hidden="true" className="envelope-flap" preserveAspectRatio="none" viewBox="0 0 300 126">
        <path d="M6 0 H294 Q302 2 297 7 L160 121 Q150 129 140 121 L3 7 Q-2 2 6 0Z" fill="var(--env)" stroke="var(--env-dark)" strokeWidth="1.5" />
      </svg>
      {onOpen ? (
        <button aria-label={label || 'Briser le sceau et ouvrir la lettre'} className="seal" disabled={opening} onClick={onOpen} type="button">{seal}</button>
      ) : (
        <span className="seal">{seal}</span>
      )}
    </div>
  )
}
