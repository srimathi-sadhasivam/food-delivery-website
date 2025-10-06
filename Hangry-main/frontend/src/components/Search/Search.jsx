import React, { useState } from 'react'
import './Search.css'
import { assets } from '../../assets/assets'

const Search = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <div className='search-container'>
      <form onSubmit={handleSearch} className='search-form'>
        <div className='search-input-container'>
          <img src={assets.search_icon} alt="search" className='search-icon' />
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={handleInputChange}
            className='search-input'
          />
        </div>
      </form>
    </div>
  )
}

export default Search
