import { HashRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { Layout } from "@/components/layout/Layout";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { useUIStore } from "@/stores/uiStore";
import CartPage from "@/app/CartPage";
import CheckoutPage from "@/app/CheckoutPage";
import HomePage from "@/app/HomePage";
import InfoPage from "@/app/InfoPage";
import NotFoundPage from "@/app/NotFoundPage";
import OrderConfirmationPage from "@/app/OrderConfirmationPage";
import OrdersPage from "@/app/OrdersPage";
import ProductPage from "@/app/ProductPage";
import ShopPage from "@/app/ShopPage";
import WishlistPage from "@/app/WishlistPage";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60_000, refetchOnWindowFocus: false, retry: 1 } },
});

export default function App() {
  const theme = useUIStore((s) => s.theme);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="shop" element={<ShopPage />} />
              <Route path="product/:id" element={<ProductPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="order-confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="info/:slug" element={<InfoPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </HashRouter>
        <Toaster theme={theme} position="top-right" richColors closeButton offset={{ top: 84 }} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
