import { useState } from 'react'
import Layout from './components/Layout'
import ScraperForm from './components/ScraperForm'
import ResultsViewer from './components/ResultsViewer'

function App() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleScrape = async () => {
    if (!url.trim()) {
      setError('Please enter a URL')
      return
    }

    try {
      new URL(url)
    } catch {
      setError('Please enter a valid URL (must start with http:// or https://)')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Scraping failed')
      }

      const data = await response.json()
      setResult(data.result)
    } catch (err) {
      setError(err.message || 'An error occurred while scraping')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    if (!result) return

    const dataStr = JSON.stringify({ result }, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `scrape-result-${Date.now()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <Layout>
      <ScraperForm
        url={url}
        setUrl={setUrl}
        onScrape={handleScrape}
        loading={loading}
      />

      {error && (
        <div className="max-w-3xl mx-auto mb-8 animate-slide-up">
          <div className="bg-red-500/10 border border-red-500/20 text-red-100 px-6 py-4 rounded-xl flex items-center gap-3 shadow-lg">
            <svg className="w-6 h-6 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold text-red-300">Scraping Failed</p>
              <p className="text-sm text-red-200/80 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {result && (
        <ResultsViewer
          result={result}
          onDownload={handleDownload}
        />
      )}
    </Layout>
  )
}

export default App
