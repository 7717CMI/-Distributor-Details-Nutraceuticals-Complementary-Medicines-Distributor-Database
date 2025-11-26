// @ts-ignore
import * as XLSX from 'xlsx'

export interface ExcelRow {
  [key: string]: any
}

export interface SheetData {
  sheetName: string
  data: ExcelRow[]
  headers: string[]
}

/**
 * Reads an Excel file and returns data from all sheets
 */
export async function readExcelFile(filePath: string): Promise<SheetData[]> {
  try {
    console.log('Fetching Excel file from:', filePath)
    const response = await fetch(filePath)
    if (!response.ok) {
      throw new Error(`Failed to fetch Excel file: ${response.status} ${response.statusText}`)
    }
    console.log('Excel file fetched successfully, size:', response.headers.get('content-length'))
    const arrayBuffer = await response.arrayBuffer()
    console.log('ArrayBuffer size:', arrayBuffer.byteLength)
    
    if (!XLSX || typeof XLSX.read !== 'function') {
      throw new Error('XLSX library not loaded properly')
    }
    
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    console.log('Workbook loaded, sheets:', workbook.SheetNames)
    
    const sheets: SheetData[] = []
    
    workbook.SheetNames.forEach((sheetName) => {
      // Skip the 'Home' sheet
      if (sheetName === 'Home') {
        return
      }
      
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
        header: 1,
        defval: '',
        raw: false
      }) as any[][]
      
      if (jsonData.length === 0) {
        sheets.push({
          sheetName,
          data: [],
          headers: []
        })
        return
      }
      
      // For this Excel structure, Row 6 (index 5) contains the actual column headers
      // Row 1: Title, Row 2: Sub-categories, Rows 3-4: Empty, Row 5: More sub-headers, Row 6: Actual headers
      let headerRowIndex = 5 // Row 6 (0-based index is 5)
      
      // If Row 6 doesn't exist or is empty, try to find the header row automatically
      if (jsonData.length <= headerRowIndex || !jsonData[headerRowIndex] || jsonData[headerRowIndex].every((cell: any) => !cell || String(cell).trim() === '')) {
        // Fallback: find the first row with multiple non-empty cells that look like headers
        let maxHeaderCells = 0
        for (let i = 0; i < Math.min(10, jsonData.length); i++) {
          const row = jsonData[i]
          if (!row) continue
          
          const headerLikeCells = row.filter((cell: any) => {
            const cellStr = String(cell || '').trim()
            return cellStr !== '' && cellStr.length > 1 && !/^\d+$/.test(cellStr)
          }).length
          
          if (headerLikeCells > maxHeaderCells && headerLikeCells >= 5) {
            maxHeaderCells = headerLikeCells
            headerRowIndex = i
          }
        }
      }
      
      // Get all headers from the detected header row (Row 6)
      const rawHeaders = (jsonData[headerRowIndex] || [])
      
      // Find the maximum number of columns across all rows to ensure we capture all headers
      const maxColumns = Math.max(
        ...jsonData.map(row => row ? row.length : 0),
        rawHeaders.length,
        29 // Minimum expected columns based on the structure
      )
      
      const headers: string[] = []
      for (let index = 0; index < maxColumns; index++) {
        const header = rawHeaders[index] ? String(rawHeaders[index] || '').trim() : ''
        // Preserve headers exactly as they are, even if empty (we'll use Column_N for truly empty ones)
        if (!header || header === '') {
          headers.push(`Column_${index + 1}`)
        } else {
          // Keep the header exactly as it appears in the Excel file
          headers.push(header)
        }
      }
      
      console.log(`Sheet ${sheetName}: Found ${headers.length} headers starting from row ${headerRowIndex + 1}`)
      console.log('Headers:', headers.slice(0, 10).join(', '), '...')
      
      // Convert rows to objects
      // Data starts from Row 7 (index 6, which is headerRowIndex + 1)
      const data: ExcelRow[] = []
      for (let i = headerRowIndex + 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (!row || row.every((cell: any) => !cell || String(cell).trim() === '')) {
          continue // Skip empty rows
        }
        
        const rowObj: ExcelRow = {}
        // Ensure all headers are present in the row object, even if empty
        headers.forEach((header, index) => {
          const value = row && row[index] !== undefined ? row[index] : ''
          // Always add the header, even if value is empty - preserve exact values
          if (value !== null && value !== undefined) {
            const strValue = String(value).trim()
            rowObj[header] = strValue
          } else {
            rowObj[header] = ''
          }
        })
        
        // Only add row if it has at least one non-empty value (not counting S.No.)
        const hasData = Object.entries(rowObj).some(([key, val]) => {
          // Skip S.No. column when checking for data
          if (key.toLowerCase().includes('s.no') || key.toLowerCase().includes('serial')) {
            return false
          }
          return val && String(val).trim() !== ''
        })
        
        if (hasData || rowObj['S.No.'] || rowObj['S_No'] || rowObj['S.No']) {
          data.push(rowObj)
        }
      }
      
      console.log(`Sheet ${sheetName}: Loaded ${data.length} data rows`)
      
      // Keep all headers - don't filter any out
      sheets.push({
        sheetName,
        data,
        headers: headers
      })
    })
    
    return sheets
  } catch (error) {
    console.error('Error reading Excel file:', error)
    throw error
  }
}

/**
 * Maps sheet names to proposition numbers
 */
export const SHEET_TO_PROPOSITION_MAP: Record<string, number> = {
  'Singapore': 1,
  'India': 2,
  'Malaysia': 3,
  'Hong Kong': 4,
  'Philippines': 5,
  'Japan': 6,
}

/**
 * Gets proposition number from sheet name
 */
export function getPropositionNumber(sheetName: string): number | null {
  return SHEET_TO_PROPOSITION_MAP[sheetName] || null
}

