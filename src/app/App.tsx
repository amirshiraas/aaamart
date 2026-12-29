import { BrowserRouter, Route, Routes } from 'react-router'
import { AccountPage } from '@/features/account/pages/AccountPage'
import { AuthProvider } from '@/features/auth/AuthContext'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { CartProvider } from '@/features/cart/CartContext'
import { CartPage } from '@/features/cart/pages/CartPage'
import { ProductPage } from '@/features/catalog/pages/ProductPage'
import { ShopPage } from '@/features/catalog/pages/ShopPage'
import { CheckoutPage } from '@/features/checkout/pages/CheckoutPage'
import { OrderPlacedPage } from '@/features/checkout/pages/OrderPlacedPage'
import { HomePage } from '@/features/home/pages/HomePage'
import { OffersPage } from '@/features/offers/pages/OffersPage'
import { Layout } from './Layout'
import { NotFoundPage } from './NotFoundPage'

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="shop" element={<ShopPage />} />
              <Route path="product/:slug" element={<ProductPage />} />
              <Route path="basket" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="order-placed" element={<OrderPlacedPage />} />
              <Route path="offers" element={<OffersPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="forgot-password" element={<ForgotPasswordPage />} />
              <Route path="reset-password" element={<ResetPasswordPage />} />
              <Route path="account" element={<AccountPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
