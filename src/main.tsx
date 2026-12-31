import {installPhotoFallback} from './lib/photoFallback';
import { MotionConfig } from "framer-motion";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

installPhotoFallback();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <MotionConfig reducedMotion="user"><App /></MotionConfig>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);