import React, {useEffect, useState} from 'react'
import api from '../api'

export default function AdminFailedNotifications(){
  const [items,setItems]=useState([])
  const [err,setErr]=useState(null)
  const [loading,setLoading]=useState(false)

  async function load(){
    setLoading(true)
    try{
      const res = await api.rawRequest('/notifications-admin/failed')
      setItems(res)
    }catch(e){ setErr(e.message) }
    setLoading(false)
  }

  useEffect(()=>{ load() },[])

  async function retry(id){
    try{
      await api.rawRequest(`/notifications-admin/retry/${id}`, { method: 'POST' })
      await load()
    }catch(e){ alert('Retry failed: '+e.message) }
  }

  return (
    <div>
      <h2>Failed Notifications</h2>
      <div style={{ marginBottom: 8 }}>
        <a href="/admin/queues" target="_blank" rel="noreferrer">Open Queue Dashboard (Bull Board)</a>
      </div>
      {loading && <div>Loading...</div>}
      {err && <div style={{color:'red'}}>Error: {err}</div>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>ID</th><th>User</th><th>Message</th><th>Reason</th><th>When</th><th>Action</th></tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it._id} style={{ borderTop: '1px solid #ddd' }}>
              <td style={{ padding: 6 }}>{it._id}</td>
              <td style={{ padding: 6 }}>{it.user_id}</td>
              <td style={{ padding: 6 }}>{it.message}</td>
              <td style={{ padding: 6 }}>{it.failureReason}</td>
              <td style={{ padding: 6 }}>{new Date(it.created_at).toLocaleString()}</td>
              <td style={{ padding: 6 }}><button onClick={()=>retry(it._id)}>Retry</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
