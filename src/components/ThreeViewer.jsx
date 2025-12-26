import React, { useState } from 'react'

export default function ThreeViewer(){
  const [Viewer, setViewer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  async function handleLoad(){
    setLoading(true)
    setErr(null)
    try{
      // use dynamic imports at runtime; build tools won't pre-bundle these static top-level
      // imports were removed to avoid Vite dependency scan failures.
      const fiberPath = '@react-three' + '/fiber'
      const dreiPath = '@react-three' + '/drei'
      // use @vite-ignore to prevent Vite attempting static analysis of this dynamic variable import
      const fiber = await import(/* @vite-ignore */ fiberPath)
      const drei = await import(/* @vite-ignore */ dreiPath)

      const Canvas = fiber.Canvas
      const OrbitControls = drei.OrbitControls

      const DynamicViewer = ()=> (
        <div style={{width:'100%',height:360}}>
          <Canvas camera={{position:[0,0,4]}}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5,5,5]} intensity={0.8} />
            <mesh rotation={[0.4,0.2,0]}>
              <boxGeometry args={[1.8,1.2,1.2]} />
                <meshStandardMaterial color={getComputedStyle(document.documentElement).getPropertyValue('--text-secondary')?.trim() || '#888'} metalness={0.7} roughness={0.3} />
            </mesh>
            <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.6} />
          </Canvas>
        </div>
      )

      setViewer(()=>DynamicViewer)
    }catch(e){
      console.error('3D viewer load failed', e)
      setErr('3D viewer unavailable. Install `three`, `@react-three/fiber` and `@react-three/drei` to enable it.')
    }finally{
      setLoading(false)
    }
  }

  if(Viewer) return <Viewer />

  return (
    <div style={{width:'100%',height:360,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--panel)',color:'var(--text-secondary)'}}>
      <div style={{textAlign:'center',maxWidth:540}}>
        <p style={{marginBottom:12}}>3D viewer is not loaded.</p>
        {err && <p style={{color:'var(--accent)',marginBottom:8}}>{err}</p>}
        <button onClick={handleLoad} disabled={loading} style={{padding:'10px 14px',borderRadius:6,border:'1px solid var(--border-color)',background:'var(--panel)',color:'var(--text-main)'}}> {loading? 'Loading…' : 'Load 3D viewer'}</button>
        <p style={{fontSize:12,opacity:0.7,marginTop:10}}>Tip: install `three`, `@react-three/fiber`, and `@react-three/drei` for an inline 3D preview.</p>
      </div>
    </div>
  )
}
