import React from 'react'
import Card from '../../Components/Card'

const PatientInfo = () => {
    return (
        <>
            <div style={{ fontWeight: 'bold' }}><p style={{ fontSize: '20px' }}>Good Morning <span style={{ fontSize: '32px', color: '#2CA8E0' }}>Dr.Kim!</span></p></div>
            <div style={{ flexGrow: '1', color: 'white', borderRadius: '10px', backgroundColor: '#001439', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px' }}>
                <p style={{fontSize:'20px', fontWeight:'200'}}>Visits for Today</p>
                <p style={{fontSize:'50px', fontWeight:'bold'}}>104</p>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div>
                        <Card title="Total Patients" value={40} percentage="20%" isPositive={true} />
                    </div>
                    <div>
                        <Card title="Total Patients" value={40} percentage="20%" isPositive={false} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default PatientInfo
