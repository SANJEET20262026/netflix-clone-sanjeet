import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Auth } from './pages/Auth';
import { Browse } from './pages/Browse';
import { Catalog } from './pages/Catalog';
import { Profiles } from './pages/Profiles';
import { Search } from './pages/Search';
import { Watch } from './pages/Watch';
import { useSession } from './state/session';

function RequireAuth() {
  const { user, loading } = useSession();
  if (loading) return <div className="loading">Nextflix</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function RequireProfile() {
  const { profile } = useSession();
  if (!profile) return <Navigate to="/profiles" replace />;
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const { user, loading } = useSession();
  if (loading) return <div className="loading">Nextflix</div>;
  if (user) return <Navigate to="/profiles" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnly>
            <Auth mode="login" />
          </PublicOnly>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicOnly>
            <Auth mode="signup" />
          </PublicOnly>
        }
      />
      <Route element={<RequireAuth />}>
        <Route path="/profiles" element={<Profiles />} />
        <Route path="/watch/:id" element={<Watch />} />
        <Route element={<RequireProfile />}>
          <Route path="/browse" element={<Browse />} />
          <Route path="/browse/series" element={<Catalog mode="series" />} />
          <Route path="/browse/movies" element={<Catalog mode="movies" />} />
          <Route path="/browse/new" element={<Catalog mode="new" />} />
          <Route path="/browse/my-list" element={<Catalog mode="my-list" />} />
          <Route path="/search" element={<Search />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/browse" replace />} />
    </Routes>
  );
}
