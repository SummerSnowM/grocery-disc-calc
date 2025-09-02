import GroceryDiscountCalculator from "./pages/GroceryDiscountCalculator";
import 'bootstrap/dist/css/bootstrap.min.css'
import GroceryContext from './GroceryContext'
// import { useState } from 'react'
import useLocalStorage from 'use-local-storage'

export default function App() {
  const [groceries, setGroceries] = useLocalStorage("groceries", [])

  return (
    <GroceryContext.Provider value={{ groceries, setGroceries }}>
      <GroceryDiscountCalculator />
    </GroceryContext.Provider>
  )
}