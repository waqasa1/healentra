import React from 'react';
import PatientInfo from './PatientInfo';
import doctorimg from '../../assets/doctor.png'
import Calendar from './Calendar';
import PatientList from './PatientList';
import FilterableBarChart from './FilterableBarChart'

const Dashboardgrid = () => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '2.5fr 10px 1fr',
        gridTemplateRows: 'minmax(0, 2.4fr) 20px minmax(0, 1fr) minmax(0, 2fr)', 
        gap: '0',
        height: '100%',
        padding: '0 20px 20px 20px', 
      }}
    >
      <div
        style={{
          gridArea: '1 / 1 / 2 / 2',
          minHeight: 0,
          overflow: 'hidden',
          display:'flex',
          flexDirection:'column',
          position: 'relative'
        }}
      >
        <PatientInfo />
        <img  src={doctorimg} alt="doctor image" height={290} width={330} style={{position:'absolute', right:50, bottom:-1}}/>
      </div>

      <div style={{ gridArea: '1 / 2 / 5 / 3' }}></div>

      <div
        style={{
          gridArea: '1 / 3 / 4 / 4',
          minHeight: 0, 
          overflow: 'hidden',
          display:'flex'
        }}
      >
        <Calendar />
      </div>

      <div
        style={{
          gridArea: '3 / 1 / 5 / 2',
          minHeight: 0,
          overflow: 'hidden'
        }}
      >
        <FilterableBarChart />
      </div>
      
      <div
        style={{
          gridArea: '4 / 3 / 5 / 4',
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
       <PatientList />
      </div>
    </div>
  );
};

export default Dashboardgrid;