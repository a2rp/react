// AppRoutes.jsx - lazy route registration with a fresh loading boundary per path.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Loading from "./components/Loading";
import CheckoutLayout from "./components/CheckoutLayout";
const Home = lazy(() => import("./pages/home"));
const ProductDetail = lazy(() => import("./pages/productDetail"));
const Cart = lazy(() => import("./pages/cart"));
const Shipping = lazy(() => import("./pages/shipping"));
const Review = lazy(() => import("./pages/review"));
const Complete = lazy(() => import("./pages/complete"));
const Guide = lazy(() => import("./pages/guide"));
const NotFound = lazy(() => import("./pages/notFound"));
const AppRoutes = () => {
    const { pathname } = useLocation();
    return (
        <Suspense key={pathname} fallback={<Loading />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/products/:productId"
                    element={<ProductDetail />}
                />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<CheckoutLayout />}>
                    <Route path="shipping" element={<Shipping />} />
                    <Route path="review" element={<Review />} />
                    <Route path="complete" element={<Complete />} />
                </Route>
                <Route path="/guide" element={<Guide />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};
export default AppRoutes;
