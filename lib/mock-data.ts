export interface Room {
  id: string
  name: string
  width: number
  length: number
  x: number
  y: number
  color: string
}

export interface Project {
  id: string
  name: string
  type: 'House' | 'Office' | 'Apartment' | 'Commercial'
  description: string
  lastUpdated: string
  rooms: Room[]
  totalArea: number
  estimatedCostLow: number
  estimatedCostHigh: number
}

export interface MaterialEstimate {
  name: string
  quantity: string
  unit: string
}

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Modern Family Home',
    type: 'House',
    description: '3 bedroom house with garage, open kitchen, and 2 bathrooms',
    lastUpdated: '2 hours ago',
    rooms: [
      { id: '1', name: 'Living Room', width: 6, length: 5, x: 0, y: 0, color: '#E8F4F8' },
      { id: '2', name: 'Kitchen', width: 4, length: 4, x: 6, y: 0, color: '#FFF4E6' },
      { id: '3', name: 'Master Bedroom', width: 5, length: 4, x: 0, y: 5, color: '#F0E8FF' },
      { id: '4', name: 'Bedroom 2', width: 4, length: 4, x: 5, y: 5, color: '#E8FFE8' },
      { id: '5', name: 'Bedroom 3', width: 4, length: 3, x: 0, y: 9, color: '#FFE8E8' },
      { id: '6', name: 'Bathroom 1', width: 3, length: 2, x: 4, y: 9, color: '#E8F0FF' },
      { id: '7', name: 'Bathroom 2', width: 3, length: 2, x: 7, y: 9, color: '#E8F0FF' },
      { id: '8', name: 'Garage', width: 4, length: 5, x: 10, y: 0, color: '#F5F5F5' },
    ],
    totalArea: 185,
    estimatedCostLow: 245000,
    estimatedCostHigh: 320000,
  },
  {
    id: '2',
    name: 'Downtown Office',
    type: 'Office',
    description: 'Open plan office with 2 meeting rooms and break area',
    lastUpdated: '1 day ago',
    rooms: [
      { id: '1', name: 'Open Office', width: 10, length: 8, x: 0, y: 0, color: '#E8F4F8' },
      { id: '2', name: 'Meeting Room 1', width: 4, length: 4, x: 10, y: 0, color: '#F0E8FF' },
      { id: '3', name: 'Meeting Room 2', width: 4, length: 4, x: 10, y: 4, color: '#FFE8E8' },
      { id: '4', name: 'Break Room', width: 5, length: 4, x: 0, y: 8, color: '#FFF4E6' },
      { id: '5', name: 'Restrooms', width: 4, length: 4, x: 5, y: 8, color: '#E8F0FF' },
    ],
    totalArea: 148,
    estimatedCostLow: 180000,
    estimatedCostHigh: 250000,
  },
  {
    id: '3',
    name: 'Studio Apartment',
    type: 'Apartment',
    description: 'Compact studio with kitchenette and bathroom',
    lastUpdated: '3 days ago',
    rooms: [
      { id: '1', name: 'Living/Bedroom', width: 5, length: 6, x: 0, y: 0, color: '#E8F4F8' },
      { id: '2', name: 'Kitchenette', width: 3, length: 3, x: 5, y: 0, color: '#FFF4E6' },
      { id: '3', name: 'Bathroom', width: 3, length: 3, x: 5, y: 3, color: '#E8F0FF' },
    ],
    totalArea: 48,
    estimatedCostLow: 65000,
    estimatedCostHigh: 85000,
  },
]

export const materialEstimates: MaterialEstimate[] = [
  { name: 'Bricks', quantity: '12,500', unit: 'units' },
  { name: 'Cement', quantity: '180', unit: 'bags' },
  { name: 'Steel', quantity: '2.5', unit: 'tons' },
  { name: 'Sand', quantity: '45', unit: 'cubic meters' },
  { name: 'Aggregate', quantity: '30', unit: 'cubic meters' },
]

export const roomColors: Record<string, string> = {
  'Living Room': '#E8F4F8',
  'Kitchen': '#FFF4E6',
  'Bedroom': '#F0E8FF',
  'Bathroom': '#E8F0FF',
  'Garage': '#F5F5F5',
  'Office': '#E8FFE8',
  'Meeting Room': '#FFE8E8',
  'Break Room': '#FFF4E6',
}
