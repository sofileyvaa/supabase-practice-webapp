// Signing in and out, for real this time.
//
// Supabase keeps track of who is signed in, also after a page reload, and
// hands the app that person. The four functions stay the same names, so the
// pages only needed small changes.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// undefined = still checking, null = signed out, object = the signed-in user
const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data.user
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Supabase's own messages are technical. Say the same thing in plain words.
export function explainAuthError(error, action) {
  const message = (error?.message ?? '').toLowerCase()

  if (message.includes('invalid login credentials')) {
    return "That email and password don't match. Please check them and try again."
  }
  if (message.includes('already registered') || message.includes('already exists')) {
    return 'There is already an account with this email. Try signing in instead.'
  }
  if (message.includes('password should be at least') || message.includes('password is too short')) {
    return 'Your password is too short. Please use at least 6 characters.'
  }
  if (message.includes('email not confirmed')) {
    return 'Please confirm your email first. Look for the message from us in your inbox.'
  }
  if (message.includes('rate limit') || message.includes('for security purposes')) {
    return 'Too many tries in a short time. Please wait a minute and try again.'
  }
  if (message.includes('unable to validate email') || message.includes('invalid email')) {
    return "That email address doesn't look right. Please check it."
  }
  if (message.includes('signups not allowed')) {
    return 'New accounts are turned off for this app right now.'
  }

  return action === 'signup'
    ? 'We could not create your account. Please try again.'
    : 'We could not sign you in. Please try again.'
}
