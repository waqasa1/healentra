import React from 'react'
import Navbar from '../Layout/Navbar'
import Dashboardgrid from './Dashboardgrid'
import PopUp from '../../Components/Popup/PopUp'

const Dashboard = () => {
  return (
    <>
       <PopUp />
      <Navbar />
      <Dashboardgrid />
    </>
  )
}

export default Dashboard
