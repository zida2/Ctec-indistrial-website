import React from 'react'

export default function WhatsAppButton(){
  const phone = '22670000000' // update with real number
  const text = encodeURIComponent('Bonjour CTEC, je souhaite des informations sur vos machines.')
  const href = `https://wa.me/${phone}?text=${text}`
  return (
    <a className="whatsapp" href={href} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{display:'inline-block'}}>
      <div className="pulse" style={{display:'inline-flex',borderRadius:12,alignItems:'center',justifyContent:'center'}}>
        <svg width="56" height="56" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" style={{display:'block'}}>
          <path style={{fill:'var(--accent)'}} d="M12 2C6.48 2 2 6.48 2 12c0 1.99.52 3.85 1.42 5.47L2 22l4.63-1.37A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
          <path style={{fill:'var(--bg-card)'}} d="M17.3 14.9c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.19.3-.72.96-.88 1.16-.16.19-.32.21-.59.07-.27-.15-1.13-.42-2.15-1.32-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.57.12-.12.27-.32.4-.48.13-.16.17-.27.27-.45.10-.19.04-.35-.02-.5-.06-.15-.66-1.58-.9-2.17-.24-.57-.49-.49-.66-.5l-.56-.01c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.45 0 1.45 1.03 2.85 1.17 3.05.14.19 2.02 3.08 4.9 4.31 1.36.57 1.92.61 2.62.52.4-.06 1.4-.57 1.6-1.12.2-.54.2-1.01.14-1.12-.06-.1-.23-.16-.53-.3z" />
        </svg>
      </div>
    </a>
  )
}
