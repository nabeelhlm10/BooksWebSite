import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import MyOrders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <WishlistProvider>
                    <ToastProvider>
                        <Router>
                            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                                <Navbar />
                                <main style={{ flex: 1 }}>
                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/product/:id" element={<ProductDetails />} />
                                        <Route path="/cart" element={<Cart />} />
                                        <Route path="/login" element={<Login />} />
                                        <Route path="/register" element={<Register />} />
                                        <Route path="/wishlist" element={<Wishlist />} />

                                        {/* Protected Routes */}
                                        <Route element={<ProtectedRoute />}>
                                            <Route path="/my-orders" element={<MyOrders />} />
                                            <Route path="/profile" element={<Profile />} />
                                            <Route path="/checkout" element={<Checkout />} />
                                            <Route path="/order-success" element={<OrderSuccess />} />
                                        </Route>

                                        {/* Admin Routes */}
                                        <Route element={<AdminRoute />}>
                                            <Route path="/admin" element={<AdminDashboard />} />
                                        </Route>
                                    </Routes>
                                </main>
                                <Footer />
                            </div>
                        </Router>
                    </ToastProvider>
                </WishlistProvider>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
