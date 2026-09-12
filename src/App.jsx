import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './hooks/useAuth'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { HeroSkeleton } from './components/ui/Skeleton'

// Route-level code splitting: each page loads on demand instead of all
// being bundled into the initial JS payload.
const Home = lazy(() => import('./pages/Home'))
const MovieDetail = lazy(() => import('./pages/MovieDetail'))
const MoodPage = lazy(() => import('./pages/MoodPage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const Login = lazy(() => import('./pages/Auth').then(m => ({ default: m.Login })))
const Register = lazy(() => import('./pages/Auth').then(m => ({ default: m.Register })))
const Profile = lazy(() => import('./pages/Profile'))
const Watchlist = lazy(() => import('./pages/Watchlist'))
const CollectionPage = lazy(() => import('./pages/CollectionPage'))
const TopRated = lazy(() => import('./pages/TopRated'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div style={{ paddingTop: 68 }}>
      <HeroSkeleton />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <a href="#main-content" className="skip-link">Skip to content</a>
            <header>
              <Navbar />
            </header>
            <div id="main-content">
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/movie/:id" element={<MovieDetail />} />
                  <Route path="/mood/:moodKey" element={<MoodPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/watchlist" element={<Watchlist />} />
                  <Route path="/collection/:collectionId" element={<CollectionPage />} />
                  <Route path="/top-rated" element={<TopRated />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </div>
            <Footer />
          </BrowserRouter>
        </AuthProvider>
      </ErrorBoundary>
    </HelmetProvider>
  )
}
