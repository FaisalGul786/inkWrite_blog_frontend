const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const authHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
})

// AUTH
export const authAPI = {
  register: (data) => 
    fetch(`${BASE}/auth/register`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
  
  login: (data) => 
    fetch(`${BASE}/auth/login`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
}

// POSTS
export const postsAPI = {
  getAll: (params) => 
    fetch(`${BASE}/posts?${new URLSearchParams(params)}`).then(r => r.json()),
  
  getBySlug: (slug) => 
    fetch(`${BASE}/posts/${slug}`).then(r => r.json()),
  
  create: (data, token) => 
    fetch(`${BASE}/posts`, { 
      method: 'POST', 
      headers: authHeaders(token), 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
  
  update: (id, data, token) => 
    fetch(`${BASE}/posts/${id}`, { 
      method: 'PUT', 
      headers: authHeaders(token), 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
  
  delete: (id, token) => 
    fetch(`${BASE}/posts/${id}`, { 
      method: 'DELETE', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
}

// INTERACTIONS
export const interactionsAPI = {
  like: (postId, token) => 
    fetch(`${BASE}/posts/${postId}/like`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  comment: (postId, data, token) => 
    fetch(`${BASE}/posts/${postId}/comments`, { 
      method: 'POST', 
      headers: authHeaders(token), 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
  
  deleteComment: (commentId, token) => 
    fetch(`${BASE}/comments/${commentId}`, { 
      method: 'DELETE', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  bookmark: (postId, token) => 
    fetch(`${BASE}/posts/${postId}/bookmark`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  getBookmarks: (token) => 
    fetch(`${BASE}/users/me/bookmarks`, { 
      headers: authHeaders(token) 
    }).then(r => r.json()),
}

// USERS
export const usersAPI = {
  getProfile: (username) => 
    fetch(`${BASE}/users/${username}`).then(r => r.json()),
  
  updateProfile: (data, token) => 
    fetch(`${BASE}/users/me`, { 
      method: 'PUT', 
      headers: authHeaders(token), 
      body: JSON.stringify(data) 
    }).then(r => r.json()),
  
  follow: (username, token) => 
    fetch(`${BASE}/users/${username}/follow`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  dashboard: (token) => 
    fetch(`${BASE}/users/me/dashboard`, { 
      headers: authHeaders(token) 
    }).then(r => r.json()),
}

// ADMIN
export const adminAPI = {
  getUsers: (token) => 
    fetch(`${BASE}/admin/users`, { 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  banUser: (userId, token) => 
    fetch(`${BASE}/admin/users/${userId}/ban`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  unbanUser: (userId, token) => 
    fetch(`${BASE}/admin/users/${userId}/unban`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),

  suspendUser: (userId, token) => 
    fetch(`${BASE}/admin/users/${userId}/suspend`, { 
      method: 'POST', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  getAllPosts: (token) => 
    fetch(`${BASE}/admin/posts`, { 
      headers: authHeaders(token) 
    }).then(r => r.json()),

  deletePost: (postId, token) => 
    fetch(`${BASE}/admin/posts/${postId}`, { 
      method: 'DELETE', 
      headers: authHeaders(token) 
    }).then(r => r.json()),

  getAllComments: (token) => 
    fetch(`${BASE}/admin/comments`, { 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  deleteComment: (commentId, token) => 
    fetch(`${BASE}/admin/comments/${commentId}`, { 
      method: 'DELETE', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
}
