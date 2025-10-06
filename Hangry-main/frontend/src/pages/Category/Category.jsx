import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import './Category.css'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import Search from '../../components/Search/Search'
import { StoreContext } from '../../context/StoreContext'

const Category = () => {
  const { category } = useParams()
  const { setSearchTerm } = useContext(StoreContext)

  // Normalize first letter uppercase to match asset categories (e.g., "Salad")
  const normalizedCategory = category
    ? category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
    : 'All'

  const handleSearch = (searchValue) => {
    setSearchTerm(searchValue)
  }

  return (
    <div className='category-page'>
      <h1 className='category-title'>{normalizedCategory}</h1>
      <Search onSearch={handleSearch}/>
      <FoodDisplay category={normalizedCategory} />
    </div>
  )
}

export default Category


