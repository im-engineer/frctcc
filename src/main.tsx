import React from 'react'
import ReactDOM from 'react-dom/client'
import Wedding from "./app/App"
import Village from "./app/village/Village"
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {window.location.pathname.replace(/\/$/, '') === '/wedding' ? <Wedding /> : <Village />}
  </React.StrictMode>,
)
