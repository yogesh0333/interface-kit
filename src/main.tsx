import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Button, Field } from './Components'
function App(){
 const [message,setMessage]=useState('')
 return <main><p>Component playground</p><h1>Interface Kit</h1><p>Reusable, accessible controls for React applications.</p><section><h2>Buttons</h2><Button onClick={()=>setMessage('Primary action selected')}>Primary action</Button> <Button tone="secondary" onClick={()=>setMessage('Secondary action selected')}>Secondary action</Button> <Button disabled>Disabled</Button><p role="status">{message}</p></section><section><h2>Form fields</h2><Field label="Email address" type="email" hint="Use a valid email address." /></section></main>
}
createRoot(document.getElementById('root')!).render(<App/>)
