import { Proposition } from '../lib/proposition-types'

interface GenericPropositionTableProps {
  data: Proposition[]
  searchTerm: string
  title?: string
}

export function GenericPropositionTable({ data, searchTerm, title }: GenericPropositionTableProps) {
  const filteredData = searchTerm
    ? data.filter(item =>
        Object.values(item).some(val =>
          String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    : data

  if (filteredData.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="text-center text-gray-500">No data found matching your search criteria.</div>
      </div>
    )
  }

  // Get all unique headers from the data
  // Use all rows to get complete set of headers to ensure we show all columns
  const allHeaders = new Set<string>()
  filteredData.forEach(item => {
    Object.keys(item).forEach(key => allHeaders.add(key))
  })
  
  const headers = Array.from(allHeaders).filter(header => header && header.trim() !== '')
  
  // Sort headers to put S.No. or similar first if it exists
  headers.sort((a, b) => {
    if (a.toLowerCase().includes('s.no') || a.toLowerCase().includes('serial')) return -1
    if (b.toLowerCase().includes('s.no') || b.toLowerCase().includes('serial')) return 1
    return 0
  })

  // Map headers to their section colors based on Excel structure
  const getHeaderColor = (header: string): string => {
    const headerLower = header.toLowerCase()
    
    // COMPANY INFORMATION - Light purple (#E6E6FA or similar)
    if (
      headerLower.includes('s.no') || 
      headerLower.includes('company name') ||
      headerLower.includes('year established') ||
      headerLower.includes('headquarters') ||
      headerLower.includes('cities') ||
      headerLower.includes('regions covered') ||
      headerLower.includes('ownership type') ||
      headerLower.includes('employees') ||
      headerLower.includes('revenue') ||
      headerLower.includes('turnover')
    ) {
      return '#E6E6FA' // Light purple (lavender)
    }
    
    // CONTACT DETAILS - Light blue (#E0F6FF or similar)
    if (
      headerLower.includes('contact person') ||
      headerLower.includes('designation') ||
      headerLower.includes('role') ||
      headerLower.includes('email') ||
      headerLower.includes('phone') ||
      headerLower.includes('whatsapp') ||
      headerLower.includes('linkedin') ||
      headerLower.includes('website')
    ) {
      return '#E0F6FF' // Light blue
    }
    
    // PRODUCT PORTFOLIO - Light blue (#E0F6FF)
    if (
      headerLower.includes('product categories') ||
      headerLower.includes('product form') ||
      headerLower.includes('price segment') ||
      headerLower.includes('exclusive') ||
      headerLower.includes('partnerships') ||
      headerLower.includes('duration of brand')
    ) {
      return '#E0F6FF' // Light blue
    }
    
    // DISTRIBUTION CHANNELS - Light orange (#FFE4B5 or similar)
    if (
      headerLower.includes('online channel') ||
      headerLower.includes('offline channel') ||
      headerLower.includes('distribution channel')
    ) {
      return '#FFE4B5' // Light orange (moccasin)
    }
    
    // SWOT Analysis - Light pink (#FFE4E1 or similar)
    if (
      headerLower.includes('strengths') ||
      headerLower.includes('weaknesses') ||
      headerLower.includes('opportunities') ||
      headerLower.includes('threats')
    ) {
      return '#FFE4E1' // Light pink (misty rose)
    }
    
    // CMI Insights - Light blue (#E0F6FF)
    if (
      headerLower.includes('competitive benchmarking') ||
      headerLower.includes('additional comments') ||
      headerLower.includes('cmi') ||
      headerLower.includes('notes')
    ) {
      return '#E0F6FF' // Light blue
    }
    
    // Default color for unmatched headers
    return '#F5F5F5' // Light gray
  }
  
  // Special color for S.No. column (purple background as shown in Excel)
  const getSNoColor = () => {
    return '#9370DB' // Medium purple (medium slate blue)
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      {title && (
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm" style={{ tableLayout: 'auto' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
            <tr>
              {headers.map((header, index) => {
                const headerLower = header.toLowerCase()
                const isSNo = headerLower.includes('s.no') || headerLower.includes('serial')
                const bgColor = isSNo ? getSNoColor() : getHeaderColor(header)
                const textColor = isSNo ? '#FFFFFF' : '#000000'
                
                return (
                  <th
                    key={header}
                    className={`p-3 border border-gray-400 font-bold text-left ${
                      index === 0 ? 'sticky left-0 z-20' : ''
                    }`}
                    style={{ 
                      minWidth: '150px', 
                      fontSize: '11px',
                      backgroundColor: bgColor,
                      color: textColor,
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                  >
                    {header}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, rowIndex) => (
              <tr 
                key={rowIndex} 
                className={`${rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors duration-150`}
              >
                {headers.map((header, colIndex) => {
                  const value = item[header]
                  const displayValue = value !== null && value !== undefined ? String(value) : ''
                  const headerLower = header.toLowerCase()
                  const isSNo = headerLower.includes('s.no') || headerLower.includes('serial')
                  const isFirstColumn = colIndex === 0
                  
                  return (
                    <td
                      key={header}
                      className={`p-3 border border-gray-300 text-gray-800 ${
                        isFirstColumn ? 'sticky left-0 z-10 font-medium' : ''
                      }`}
                      style={{
                        backgroundColor: isSNo 
                          ? rowIndex % 2 === 0
                            ? '#F0E6FF' // Light purple for S.No. column
                            : '#E6D9F5' // Slightly darker purple for alternating rows
                          : 'transparent'
                      }}
                    >
                      {displayValue}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredData.length === 0 && (
        <div className="p-4 text-center text-gray-500">No data found matching your search criteria.</div>
      )}
    </div>
  )
}

