import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import '@fontsource/charm/700.css'
import '@fontsource-variable/nunito'
import './styles.css'
import PasswordPage from './PasswordPage.jsx'
import FireworksPage from './FireworksPage.jsx'
import GiftPage from './GiftPage.jsx'
import ReceivedGate from './ReceivedGate.jsx'
import Petals from './Petals.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Petals />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<ReceivedGate />}>
            <Route path="/" element={<PasswordPage />} />
            <Route path="/phao-hoa" element={<FireworksPage />} />
            <Route path="/qua" element={<GiftPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
