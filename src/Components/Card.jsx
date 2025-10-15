import React from 'react';

const Card = ({ title, value, percentage, isPositive = true }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        padding: '15px 20px',
        width: '180px', 
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          color: 'black',
          fontSize: '16px',
          fontWeight: '600',
          marginBottom: '10px',
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <div
          style={{
            color: 'black',
            fontSize: '32px',
            fontWeight: 'bold',
            lineHeight: '1',
          }}
        >
          {value}
        </div>
        
        <div
          style={{
            backgroundColor: isPositive ? '#8bc34a' : '#42a5f5',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: '600',
            padding: '4px 8px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            lineHeight: '1',
            marginLeft: '10px',
          }}
        >
          {percentage}
          <span
            style={{
              marginLeft: '4px',
              fontSize: '10px',
              transform: `rotate(${isPositive ? '-45deg' : '45deg'})`,
              display: 'inline-block',
            }}
          >
            {isPositive ? '↗' : '↘'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
