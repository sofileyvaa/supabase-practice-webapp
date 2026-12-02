import { Routes, Route, Navigate } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// Shown for a moment while we ask Supabase who is signed in.
function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <p className="text-slate-500">One moment…</p>
    </main>
  )
}

// Signed-out visitors may not open the todo list.
function OnlySignedIn({ children }) {
  const user = useUser()
  if (user === undefined) return <Loading />
  if (user === null) return <Navigate to="/signin" replace />
  return children
}

// Signed-in visitors have no use for the sign-in pages.
function OnlySignedOut({ children }) {
  const user = useUser()
  if (user === undefined) return <Loading />
  if (user) return <Navigate to="/" replace />
  return children
}

// One page per address:
//   /          the todo list
//   /signin    sign in
//   /signup    create an account
export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <OnlySignedIn>
            <TodosPage />
          </OnlySignedIn>
        }
      />
      <Route
        path="/signin"
        element={
          <OnlySignedOut>
            <SignInPage />
          </OnlySignedOut>
        }
      />
      <Route
        path="/signup"
        element={
          <OnlySignedOut>
            <SignUpPage />
          </OnlySignedOut>
        }
      />
    </Routes>
  )
}
