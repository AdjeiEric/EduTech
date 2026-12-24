import React from 'react'
import { Outlet } from 'react-router-dom'

const Nested = () => {
  return (
    <>
        <h1>Nested Routing</h1>
        <Outlet />
    </>
  )
}

export default Nested