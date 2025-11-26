// Generic proposition type that can handle any Excel data structure
export interface Proposition {
  [key: string]: any
}

// Proposition 1 - Standard (Singapore)
export interface Proposition1 extends Proposition {
  S_No?: number | string
  [key: string]: any
}

// Proposition 2 - Advance (India)
export interface Proposition2 extends Proposition {
  S_No?: number | string
  [key: string]: any
}

// Proposition 3 - Premium (Malaysia)
export interface Proposition3 extends Proposition {
  S_No?: number | string
  [key: string]: any
}

// Proposition 4 (Hong Kong)
export interface Proposition4 extends Proposition {
  S_No?: number | string
  [key: string]: any
}

// Proposition 5 (Philippines)
export interface Proposition5 extends Proposition {
  S_No?: number | string
  [key: string]: any
}

// Proposition 6 (Japan)
export interface Proposition6 extends Proposition {
  S_No?: number | string
  [key: string]: any
}
