import { useState, useEffect } from 'react'
import { DemoDataNotice } from '../components/demo-notice'
import { GenericPropositionTable } from '../components/generic-proposition-table'
import { readExcelFile, getPropositionNumber, SHEET_TO_PROPOSITION_MAP } from '../lib/excel-reader'
import { Proposition } from '../lib/proposition-types'

type PropositionType = 'proposition1' | 'proposition2' | 'proposition3' | 'proposition4' | 'proposition5' | 'proposition6'

const PROPOSITION_LABELS: Record<PropositionType, { label: string; country: string }> = {
  proposition1: { label: 'Singapore', country: 'Singapore' },
  proposition2: { label: 'India', country: 'India' },
  proposition3: { label: 'Malaysia', country: 'Malaysia' },
  proposition4: { label: 'Hong Kong', country: 'Hong Kong' },
  proposition5: { label: 'Philippines', country: 'Philippines' },
  proposition6: { label: 'Japan', country: 'Japan' },
}

export function CustomersPage() {
  const [activeProposition, setActiveProposition] = useState<PropositionType>('proposition1')
  const [searchTerm, setSearchTerm] = useState('')
  const [propositionData, setPropositionData] = useState<Record<PropositionType, Proposition[]>>({
    proposition1: [],
    proposition2: [],
    proposition3: [],
    proposition4: [],
    proposition5: [],
    proposition6: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      loadExcelData()
    } catch (err: any) {
      console.error('Error in useEffect:', err)
      setError(`Initialization error: ${err?.message || 'Unknown error'}`)
      setLoading(false)
    }
  }, [])

  async function loadExcelData() {
    try {
      setLoading(true)
      setError(null)
      
      console.log('Loading Excel file...')
      const sheets = await readExcelFile('/sample-framework.xlsx')
      console.log('Loaded sheets:', sheets.map(s => ({ name: s.sheetName, rows: s.data.length })))
      
      const newData: Record<PropositionType, Proposition[]> = {
        proposition1: [],
        proposition2: [],
        proposition3: [],
        proposition4: [],
        proposition5: [],
        proposition6: [],
      }

      sheets.forEach((sheet) => {
        const propNumber = getPropositionNumber(sheet.sheetName)
        console.log(`Sheet: ${sheet.sheetName}, Prop: ${propNumber}, Rows: ${sheet.data.length}`)
        if (propNumber && propNumber >= 1 && propNumber <= 6) {
          const propKey = `proposition${propNumber}` as PropositionType
          newData[propKey] = sheet.data as Proposition[]
        }
      })

      console.log('Final data:', Object.keys(newData).map(k => ({ key: k, count: newData[k as PropositionType].length })))
      setPropositionData(newData)
      setLoading(false)
    } catch (err: any) {
      console.error('Error loading Excel data:', err)
      setError(`Failed to load data from Excel file: ${err?.message || 'Unknown error'}. Please check the browser console for details.`)
      setLoading(false)
    }
  }

  const handleExport = () => {
    const currentData = propositionData[activeProposition]
    if (currentData.length === 0) return

    const headers = Array.from(
      new Set(currentData.flatMap(item => Object.keys(item)))
    ).filter(header => header && header.trim() !== '')

    let csv = headers.join(',') + '\n'
    currentData.forEach(row => {
      csv += headers.map(header => {
        const value = row[header] || ''
        return `"${String(value).replace(/"/g, '""')}"`
      }).join(',') + '\n'
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `proposition_${activeProposition}_${PROPOSITION_LABELS[activeProposition].country}_export.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="max-w-full mx-auto page-container">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-lg text-gray-600 mb-2">Loading data from Excel file...</div>
            <div className="text-sm text-gray-500">Please wait...</div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-full mx-auto page-container">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-4">
          <div className="flex items-center">
            <i className="bi bi-exclamation-triangle-fill text-red-500 text-xl mr-3"></i>
            <span className="text-red-700">{error}</span>
          </div>
        </div>
        <button
          onClick={loadExcelData}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  const currentData = propositionData[activeProposition]
  const propositionInfo = PROPOSITION_LABELS[activeProposition]

  return (
    <div className="max-w-full mx-auto page-container">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Nutraceuticals/Complementary Medicines Distributor Database</h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Distributor Details</h2>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
          <div className="flex items-center">
            <i className="bi bi-exclamation-triangle-fill text-red-500 text-xl mr-3"></i>
            <div>
              <span className="text-red-700 font-semibold">Error: </span>
              <span className="text-red-700">{error}</span>
            </div>
          </div>
          <button
            onClick={loadExcelData}
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm"
          >
            Retry Loading
          </button>
        </div>
      )}

      <DemoDataNotice />

      {/* Proposition Selection Buttons */}
      <div className="mb-6 flex flex-wrap gap-4">
        {(Object.keys(PROPOSITION_LABELS) as PropositionType[]).map((prop) => {
          const info = PROPOSITION_LABELS[prop]
          const isActive = activeProposition === prop
          const dataCount = propositionData[prop].length
          
          return (
            <button
              key={prop}
              onClick={() => setActiveProposition(prop)}
              className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 border-2 ${
                isActive
                  ? 'bg-[#FFB366] text-gray-900 border-[#FFB366] shadow-lg'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 shadow-sm'
              }`}
            >
              {info.country} {dataCount > 0 && `(${dataCount})`}
            </button>
          )
        })}
      </div>

      {/* Search and Export */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <button
          onClick={handleExport}
          disabled={currentData.length === 0}
          className="bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="bi bi-download mr-2"></i>
          Export to CSV
        </button>
      </div>

      {/* Data Info */}
      {currentData.length > 0 && (
        <div className="mb-4 text-sm text-gray-600">
          Showing {currentData.length} {currentData.length === 1 ? 'record' : 'records'} for {propositionInfo.country}
        </div>
      )}

      {/* Table Display */}
      <div className="mb-6">
        {currentData.length > 0 ? (
          <GenericPropositionTable
            data={currentData}
            searchTerm={searchTerm}
            title={propositionInfo.country}
          />
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center text-gray-500">
              No data available for {propositionInfo.country}.
              <br />
              Please check if the sheet exists in the Excel file.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
