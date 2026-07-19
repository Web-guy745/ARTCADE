import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import EditProfile from './pages/EditProfile'
import ArtistProfile from './pages/ArtistProfile'
import UploadArtwork from './pages/UploadArtwork'
import BrowseArtists from './pages/BrowseArtists'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile/edit"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />

<Route
  path="/artists"
  element={
    <ProtectedRoute>
      <BrowseArtists />
    </ProtectedRoute>
  }
/>
        <Route
          path="/artist/:id"
          element={
            <ProtectedRoute>
              <ArtistProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload-artwork"
          element={
            <ProtectedRoute>
              <UploadArtwork />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}