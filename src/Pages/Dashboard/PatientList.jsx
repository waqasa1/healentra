import React from 'react';

const PatientList = () => {
  const patients = [
    {
      initials: 'DW',
      name: 'Denzel White',
      detail: 'Report',
      time: '9:00 AM',
      colorType: 'blue',
      isActive: true
    },
    {
      initials: 'SM',
      name: 'Stacy Mitchell',
      detail: 'Weekly Visit',
      time: '9:15 AM',
      colorType: 'green',
      isActive: false
    },
  ];

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        padding: '5px 10px',
        marginTop: '30px'
      }}
    >

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
          color: 'black',
          fontSize: '18px',
          fontWeight: '600',
        }}
      >
        <div>Patient List</div>
        <div
          style={{
            color: '#6c757d',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          Today
          <span
            style={{
              marginLeft: '5px',
              fontSize: '10px'
            }}
          >
            ▼
          </span>
        </div>
      </div>


      <div>
        {patients.map((patient, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 10px',
              borderRadius: '8px',
              marginBottom: '10px',
              cursor: 'pointer',
              ...(patient.isActive ? { backgroundColor: '#e3f2fd' } : {})
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: '15px',
                  fontSize: '14px',
                  fontWeight: 'bold',

                  border: patient.colorType === 'blue' ? '2px solid #90caf9' : '2px solid #c8e6c9',
                  color: patient.colorType === 'blue' ? '#1e88e5' : '#388e3c',
                  backgroundColor: patient.colorType === 'blue' ? '#e3f2fd' : '#e8f5e9',
                }}
              >
                {patient.initials}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    fontWeight: '600',
                    color: '#212529',
                  }}
                >
                  {patient.name}
                </div>


                <div
                  style={{
                    fontSize: '12px',
                    color: patient.colorType === 'blue' ? '#42a5f5' : '#66bb6a',
                    marginTop: '2px',
                  }}
                >
                  {patient.detail}
                </div>
              </div>
            </div>


            <div
              style={{
                fontSize: '14px',
                fontWeight: '600',
                padding: '4px 8px',
                borderRadius: '4px',

                color: patient.colorType === 'blue' ? '#42a5f5' : '#66bb6a',
                backgroundColor: patient.colorType === 'blue' ? '#e3f2fd' : '#e8f5e9',
              }}
            >
              {patient.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientList;
