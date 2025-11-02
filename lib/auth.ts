import type { User } from "./db"

// Mock authentication
let currentUser: User | null = null

export const auth = {
  getCurrentUser: () => currentUser,
  setCurrentUser: (user: User | null) => {
    currentUser = user
  },
  validateEmail: (email: string): boolean => {
    return email.endsWith("@students.iiests.ac.in")
  },
  isLoggedIn: () => currentUser !== null,
}
