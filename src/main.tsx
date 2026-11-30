import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { WatchlistProvider } from './context/WatchlistContext.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* // ROUTER PROVIDER: mengaktifkan BrowserRouter untuk seluruh aplikasi */}
    <BrowserRouter>
      {/* // GLOBAL STATE (Context): watchlist tersedia di semua halaman */}
      <WatchlistProvider>
        <App />
      </WatchlistProvider>
    </BrowserRouter>
  </StrictMode>,
)
