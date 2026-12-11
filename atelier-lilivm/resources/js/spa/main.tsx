import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/spa/context/auth';
import { CartProvider } from '@/spa/context/cart';
import App from '@/spa/App';
import './styles.css';

const root = document.getElementById('root');

if (!root) {
    throw new Error('Missing #root element.');
}

createRoot(root).render(
    <StrictMode>
        <AuthProvider>
            <CartProvider>
                <App />
                <Toaster position="bottom-right" richColors />
            </CartProvider>
        </AuthProvider>
    </StrictMode>,
);
