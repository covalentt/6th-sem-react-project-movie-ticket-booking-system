/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const USER_KEY = 'cinehub_user'
const USERS_KEY = 'cinehub_users'
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

const AuthContext = createContext(null)

function readCurrentUser() {
  try {
    const storedUser = window.localStorage.getItem(USER_KEY)
    return storedUser ? JSON.parse(storedUser) : null
  } catch {
    return null
  }
}

function readUsers() {
  try {
    const storedUsers = window.localStorage.getItem(USERS_KEY)
    const parsedUsers = storedUsers ? JSON.parse(storedUsers) : []
    return Array.isArray(parsedUsers) ? parsedUsers : []
  } catch {
    return []
  }
}

function hashPassword(password) {
  let hash = 5381

  for (let index = 0; index < password.length; index += 1) {
    hash = (hash * 33) ^ password.charCodeAt(index)
  }

  return `demo_${(hash >>> 0).toString(16)}_${password.length}`
}

function validateCredentials(email, password) {
  if (!emailPattern.test(email.trim())) {
    throw new Error('Enter a valid email address.')
  }

  if (password.length < 8 || !/\d/.test(password)) {
    throw new Error('Password must be at least 8 characters and include a number.')
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readCurrentUser)

  const login = (email, password) => {
    validateCredentials(email, password)
    const normalizedEmail = email.trim().toLowerCase()
    const registeredUser = readUsers().find((candidate) => candidate.email === normalizedEmail)

    if (!registeredUser || registeredUser.passwordHash !== hashPassword(password)) {
      throw new Error('Incorrect email or password.')
    }

    const nextUser = {
      name: registeredUser.name,
      email: registeredUser.email,
      gender: registeredUser.gender,
      phone: registeredUser.phone,
    }
    window.localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
    return nextUser
  }

  const signup = (name, email, password, gender, phone) => {
    validateCredentials(email, password)
    const normalizedEmail = email.trim().toLowerCase()
    const users = readUsers()

    if (!name.trim()) {
      throw new Error('Enter your name.')
    }

    if (!gender) {
      throw new Error('Select your gender.')
    }

    if (!/^(?:\+977[-\s]?)?9\d{9}$/.test(phone.trim())) {
      throw new Error('Enter a valid Nepal phone number.')
    }

    if (users.some((candidate) => candidate.email?.trim().toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists.')
    }

    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      gender,
      phone: phone.trim(),
      passwordHash: hashPassword(password),
    }

    window.localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
    const currentUser = {
      name: newUser.name,
      email: newUser.email,
      gender: newUser.gender,
      phone: newUser.phone,
    }
    window.localStorage.setItem(USER_KEY, JSON.stringify(currentUser))
    setUser(currentUser)
    return currentUser
  }

  const logout = () => {
    window.localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
