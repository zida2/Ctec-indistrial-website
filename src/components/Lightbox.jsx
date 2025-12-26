import React from 'react'

export default function Lightbox({images, startIndex=0, onClose}){
  const [index, setIndex] = React.useState(startIndex)
  const closeBtnRef = React.useRef(null)
  const containerRef = React.useRef(null)

  if(!images || images.length===0) return null

  const prev = () => setIndex((i)=> (i-1+images.length)%images.length)
  const next = () => setIndex((i)=> (i+1)%images.length)

  // keyboard handlers and focus management
  React.useEffect(()=>{
    const prevActive = document.activeElement
    // focus the close button when opened
    setTimeout(()=> closeBtnRef.current?.focus(), 0)

    const onKey = (e) => {
      if(e.key === 'Escape') {
        onClose && onClose()
      } else if(e.key === 'ArrowLeft'){
        prev()
      } else if(e.key === 'ArrowRight'){
        next()
      }
    }
    document.addEventListener('keydown', onKey)
    return ()=>{
      document.removeEventListener('keydown', onKey)
      // restore focus
      prevActive && prevActive.focus && prevActive.focus()
    }
  }, [onClose])

  // Listen for global openLightbox events (service page thumbnails)
  React.useEffect(()=>{
    function onGlobal(e){
      if(!e.detail) return
      const imgs = e.detail.images || []
      const idx = e.detail.index || 0
      setIndex(idx)
      // replace images prop contents by updating state via closure is not possible here;
      // instead we call onClose opener codepath: we ignore because ServiceDetail will mount its own Lightbox.
    }
    window.addEventListener('openLightbox', onGlobal)
    return ()=> window.removeEventListener('openLightbox', onGlobal)
  }, [])

  // trap simple focus within lightbox (basic)
  React.useEffect(()=>{
    const el = containerRef.current
    if(!el) return
    const focusable = el.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last = focusable[focusable.length-1]
    function handleTab(e){
      if(e.key !== 'Tab') return
      if(e.shiftKey){ // shift+tab
        if(document.activeElement === first){ e.preventDefault(); last.focus() }
      } else {
        if(document.activeElement === last){ e.preventDefault(); first.focus() }
      }
    }
    el.addEventListener('keydown', handleTab)
    return ()=> el.removeEventListener('keydown', handleTab)
  }, [])

  // images may be array of strings or objects {src, caption, title}
  const current = typeof images[index] === 'string' ? { src: images[index], caption: '' } : (images[index] || {})

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="lightbox-inner" onClick={e=>e.stopPropagation()} ref={containerRef}>
        <button ref={closeBtnRef} className="lightbox-close" onClick={onClose} aria-label="Fermer la vue agrandie">×</button>
        <img src={current.src} alt={current.caption || `image ${index + 1} sur ${images.length}`} style={{maxWidth:'100%',maxHeight:'70vh',borderRadius:6}} loading="eager" />
        {current.title && <div style={{marginTop:8,fontWeight:800,color:'var(--text-main)'}}>{current.title}</div>}
        {current.caption && <div style={{marginTop:6,color:'var(--muted)'}}>{current.caption}</div>}
        {images.length>1 && (
          <div className="lightbox-controls" role="toolbar" aria-label="Navigation des images">
            <button onClick={prev} className="btn" aria-label="Image précédente">◀ Préc.</button>
            <div style={{color:'var(--muted)',alignSelf:'center'}}>{index+1} / {images.length}</div>
            <button onClick={next} className="btn" aria-label="Image suivante">Suiv. ▶</button>
          </div>
        )}
      </div>
    </div>
  )
}
