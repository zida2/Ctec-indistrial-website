import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// apply persisted theme before rendering to avoid flash
try{
  const t = localStorage.getItem('theme')
  if(t === 'dark') document.body.classList.add('dark')
}catch(e){}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Set CSS variable for header height to avoid content hiding under sticky header
function updateHeaderOffset(){
  const header = document.querySelector('.header')
  const root = document.documentElement
  if(header && root){
    const h = header.getBoundingClientRect().height
    root.style.setProperty('--header-offset', `${Math.ceil(h)}px`)
  }
}
window.addEventListener('load', updateHeaderOffset)
window.addEventListener('resize', updateHeaderOffset)
// also update after a short delay for HMR/layout changes
setTimeout(updateHeaderOffset, 500)
