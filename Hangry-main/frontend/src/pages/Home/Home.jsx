import React, { useState, useContext } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
import Search from '../../components/Search/Search'
import { StoreContext } from '../../context/StoreContext'

const Home = () => {

    const [category,setCategory] = useState("All");
    const { setSearchTerm } = useContext(StoreContext)
    
    const handleSearch = (searchValue) => {
        setSearchTerm(searchValue)
    }
    
  return (
    <div>
        <Header/>
        <Search onSearch={handleSearch}/>
        <ExploreMenu category={category} setCategory={setCategory}/>
        <FoodDisplay category={category}/>
        <AppDownload/>
    </div>
  )
}

export default Home