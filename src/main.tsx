import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Header } from './Header/Header'
import { Form } from './Order/Form/Form'
import { Map } from './Order/Map/Map'
import { List } from './Order/List/List'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div><Header /></div>
    <div><Form /></div>
    <div></div>
    <div><List /></div>
    <div><Map></Map></div>
  </StrictMode>,
)