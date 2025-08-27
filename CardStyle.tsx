import React from 'react';

const CardStyle: React.FC = () => {
    const cardStyle: React.CSSProperties = {
    backgroundColor: 'f4f4f4',
    border: '1px solid #ccc',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
 
    }


return <div style={cardStyle}>Styled Card</div>

}
 
export default CardStyle;




