import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { PostsProvider } from './context/PostsContext'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PostsProvider>
      <App />
    </PostsProvider>
  </React.StrictMode>
)
