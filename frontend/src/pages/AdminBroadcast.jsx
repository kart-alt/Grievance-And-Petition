import React, {useState} from 'react'
import api from '../api'
import { getToken } from '../api'

// helper to call backend with token
api.request = async function(path, opts = {}){
  const token = getToken()
  opts = opts || {}
  opts.headers = Object.assign({}, opts.headers || {})
  if (token) opts.headers['Authorization'] = `Bearer ${token}`
  const res = await fetch((import.meta.env.VITE_API_BASE || 'http://localhost:3000/api') + path, opts)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export default function AdminBroadcast(){
  const [message,setMessage]=useState('')
  const [role,setRole]=useState('')
  const [dept,setDept]=useState('')
  const [result,setResult]=useState(null)

  async function send(e){
    e.preventDefault()
    try{
      const res = await api.request('/notifications/broadcast', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ message, role: role||undefined, department: dept||undefined }) })
      setResult('Sent to ' + (res.sent||0) + ' users')
    }catch(err){ setResult('Error: '+err.message) }
  }

  return (
    <div>
      <h2>Broadcast Notification</h2>
      <form onSubmit={send}>
        <div><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Message body" rows={4} style={{width:400}} /></div>
        <div><input placeholder="Role (optional)" value={role} onChange={e=>setRole(e.target.value)} /></div>
        <div><input placeholder="Department (optional)" value={dept} onChange={e=>setDept(e.target.value)} /></div>
        <button>Send</button>
      </form>
      <div>{result}</div>
    </div>
  )
}
