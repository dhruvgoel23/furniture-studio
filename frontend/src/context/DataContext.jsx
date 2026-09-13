import { createContext, useContext, useEffect, useState } from 'react'
import { productService } from '../services/productService'

const DataContext = createContext(null)
export const useData = () => useContext(DataContext)

export function DataProvider({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const refresh = async () => {
    try { setProducts(await productService.list()) }
    catch (err) { setLoadError(err.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { refresh() }, [])

  return (
    <DataContext.Provider value={{ products, setProducts, refresh, loading, loadError }}>
      {children}
    </DataContext.Provider>
  )
}
