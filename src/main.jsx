import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import PlayerContextProvider from './context/PlayerContext.jsx'
createRoot(document.getElementById('root')).render(
  //BrowserRouter is a component from react-router-dom library. 
  //It is used in React projects when we want navigation between pages (or components) without reloading the whole website.
  //used to To enable Single Page Application (SPA) behavior.

  //Without BrowserRouter, if you try to use <Route>, <Link>, etc.,
  //React will throw an error because it doesn’t know how to handle navigation.
  <StrictMode>
    <BrowserRouter>
    <PlayerContextProvider>
      <App />
    </PlayerContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
