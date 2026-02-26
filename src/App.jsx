import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import HomeCmp from './components/HomeCmp'
import AboutCmp from './components/AboutCmp'
import CollegeCmp from './components/CollegeCmp'
import UserList from './components/UserList'
import UserDetail from './components/UserDetail'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Navbar/> */}

      <Routes >
        <Route path='/' element={<Navbar />}>
          <Route path='/' element={<HomeCmp />} />
          <Route path='/about' element={<AboutCmp />} />
          <Route path='/contact' element={<CollegeCmp />} />


          <Route path="/user">
            <Route path="detail/:id" element={<UserDetail/>} />
            <Route path="list" element={<UserList />} />
          </Route>

          <Route path='/*' element={<h1>Page not found</h1>} />



        </Route>

        <Route path="college" element={<CollegeCmp />} />



        {/* <Route path='/*' element={<h1>Page not found</h1>} /> */}

      </Routes>


    </>
  )
}

export default App
