import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AdminPage } from './pages/AdminPage'
import { AuthPage } from './pages/AuthPage'
import { CartPage } from './pages/CartPage'
import { CatalogPage } from './pages/CatalogPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { WishlistPage } from './pages/WishlistPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<CatalogPage />} path="/catalog" />
        <Route element={<ProductDetailPage />} path="/product/:productId" />
        <Route element={<CartPage />} path="/cart" />
        <Route element={<CheckoutPage />} path="/checkout" />
        <Route element={<WishlistPage />} path="/wishlist" />
        <Route element={<AuthPage />} path="/auth" />
        <Route element={<AdminPage />} path="/admin" />
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
    </Layout>
  )
}

export default App
