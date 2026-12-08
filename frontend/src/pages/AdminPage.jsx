import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getRequest } from '../api.js'

export default function AdminPage({ user, userLoaded }) {
    const [words, setWords] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    console.log({ user, userLoaded })
    useEffect(() => {
        if (!userLoaded || user?.id !== 1) return
        async function loadWords() {
            try {
                const data = await getRequest('/admin/words')
                setWords(data)
            } catch (err) {
                setError(err.message || 'Failed to load words')
            } finally {
                setLoading(false)   
            }
            }

        loadWords()
    }, [user, userLoaded])

    if (!userLoaded) return null
    if (user?.id !== 1) return <Navigate to="/" replace />
    if (loading) return <p>Loading words...</p>
    if (error) return <p>Error: {error}</p>

    function formatShortDateTime(value) {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return String(value);

        return date.toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    }

  return (
    <div>
      <h1>Admin — Words</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Word</th>
            <th>Votes</th>
            <th>Latest Vote</th>
            <th>User ID</th>
            <th>Used as WOTD</th>
            <th>Marked for Deletion</th>
          </tr>
        </thead>
        <tbody>
          {words.map((item) => (
            <tr key={item.id} className={item.marked_for_deletion ? 'table-danger' : ''}>
              <td>{item.id}</td>
              <td>{item.word}</td>
              <td>{item.votes_total}</td>
              <td>{formatShortDateTime(item.latest_vote)}</td>
              <td>{item.first_submitted_user_id}</td>
              <td>{String(item.has_been_wotd)}</td>
              <td>{String(item.marked_for_deletion)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}