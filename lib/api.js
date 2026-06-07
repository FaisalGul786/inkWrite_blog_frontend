const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const authHeaders = (token) => ({
  'Content-Type': 'application/json',
   'Authorization': `Bearer ${token}`
})

// AUTH
export const authAPI = {
  
  register: async(data) => {
    
    console.log('data for register ... ',data)
    const response =  await fetch(`${BASE}/v1/auth/register`, { 
    	method: 'POST', 
      	headers: { 'Content-Type': 'application/json' }, 
      	body: JSON.stringify(data) 
      })
      
    const message = await response.json()
    return message
    },
  
  login: (data) => 
    fetch(`${BASE}/v1/auth/login`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(data),
      credentials: 'include' 
    }).then(r => r.json()),
}

// POSTS
export const postsAPI = {
  getAll: (params) => 
    fetch(`${BASE}/posts?${new URLSearchParams(params)}`).then(r => r.json()),
  
  getBySlug: (slug) => 
    fetch(`${BASE}/posts/${slug}`).then(r => r.json()),
    
  uploadImage: async(imageFile) => {
    console.log("image upload started")
    
    
    const formData = new FormData();
	formData.append('image', imageFile);
    
  	const message = await fetch(`${BASE}/image/upload`, {
  		method: 'POST',
  		body: formData,
  		credentials: 'include'
  	})
  	
  	const data = await message.json()
  	return data
  },
  
  create: async(data) => 
    {
    	console.log("-----------------")
    	console.log("post data ... ", data)
    	const message = await fetch(`${BASE}/v1/posts`, { 
      		method: 'POST', 
      		headers: {
      			'Content-Type': 'application/json'
      		}, 
      		body: JSON.stringify(data),
      		credentials: "include" 
    	
    	})
    	const  newMessage = await message.json()
    	return newMessage;
    },
  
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
    
  getTags: async() => {
  	const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/tags/count`, {
    cache: 'no-store'
  })
  return res.json() // [{ tag, count }, ...]
  }  
}

// INTERACTIONS
export const interactionsAPI = {
  like: (postId) => 
    fetch(`${BASE}/posts/v1/${postId}/like`, { 
      method: 'POST', 
      credentials: 'include' 
    }).then(r => r.json()),
  
  comment: async(postId, data) => 
    fetch(`${BASE}/posts/comments`, { 
      method: 'POST', 
      headers: {
      	'Content-Type': 'application/json'
      }, 
      credentials: "include",
      body: JSON.stringify({data, postId}) 
    }).then(r => r.json()),
  
  deleteComment: (commentId, token) => 
    fetch(`${BASE}/comments/${commentId}`, { 
      method: 'DELETE', 
      headers: authHeaders(token) 
    }).then(r => r.json()),
  
  bookmark: (postId) => 
    fetch(`${BASE}/posts/bookmark/${postId}`, { 
      method: 'POST', 
      credentials: 'include' 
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
