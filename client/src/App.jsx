import { Suspense, lazy, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import LoaderScreen from "./components/common/LoaderScreen";
import CompareBar from "./components/compare/CompareBar";
import { useAppDispatch } from "./redux/hooks";
import { loadTheme } from "./redux/slices/uiSlice";

const HomePage = lazy(() => import("./pages/HomePage"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
const WishlistPage = lazy(() => import("./pages/WishlistPage"));
const SearchResultsPage = lazy(() => import("./pages/SearchResultsPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadTheme());
  }, [dispatch]);

  return (
    <>
      <Suspense fallback={<LoaderScreen />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/:category" element={<CategoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
      <CompareBar />
    </>
  );
};

export default App;
