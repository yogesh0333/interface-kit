import { describe,it,expect } from 'vitest'
import { render,screen,cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import { Button,Field } from './Components'
afterEach(cleanup)
describe('controls',()=>{
 it('exposes a disabled button',()=>{render(<Button disabled>Save</Button>);expect((screen.getByRole('button',{name:'Save'}) as HTMLButtonElement).disabled).toBe(true)})
 it('connects the input label and hint',()=>{render(<Field label="Email" hint="Work address"/>);const input=screen.getByLabelText('Email');expect(input.getAttribute('aria-describedby')).toBeTruthy()})
})
