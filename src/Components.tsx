import { useId, type ButtonHTMLAttributes, type InputHTMLAttributes } from 'react'
import './style.css'
export function Button({tone='primary',className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{tone?:'primary'|'secondary'}) {
 return <button className={`kit-button ${tone} ${className}`} {...props}/>
}
export function Field({label,hint,...props}:InputHTMLAttributes<HTMLInputElement>&{label:string;hint?:string}) {
 const id=useId()
 return <div className="field"><label htmlFor={id}>{label}</label><input {...props} id={id} aria-describedby={hint ? id+'-hint':undefined}/>{hint&&<small id={id+'-hint'}>{hint}</small>}</div>
}
