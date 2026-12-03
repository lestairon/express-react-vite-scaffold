import { useEffect, useState } from "react"

const App = () => {
  const [data, setData] = useState<{ status: string } | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch('/api/health')

        if (!response.ok) throw new Error('Backend not found')

        setData(await response.json())
      } catch (e) {
        setError('Backend not found')
      } finally {
        setLoading(false)
      }
    }

    fetchHealth()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return <>
    <p>App health: {data?.status}</p>
  </>
}

export default App
