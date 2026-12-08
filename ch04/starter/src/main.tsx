import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/router'
import { ThemeProvider } from './app/ThemeProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(  //React "nhận quản lý" thẻ #root (nằm ở index.html). Mọi giao diện vẽ vào đó.
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
