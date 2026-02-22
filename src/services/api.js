const BASE_URL = 'https://dummyjson.com'

// ─── Auth ────────────────────────────────────────────────────────────────────

export const loginUser = async (username, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}

// ─── Users ───────────────────────────────────────────────────────────────────

export const fetchUsers = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/users?limit=30`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch users')
  }

  return data.users
}

// ─── Products ────────────────────────────────────────────────────────────────

export const fetchProducts = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${BASE_URL}/products?limit=30`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch products')
  }

  return data.products
}
