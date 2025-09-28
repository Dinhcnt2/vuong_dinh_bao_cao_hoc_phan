import React from 'react';

export default function VvdContact() {
  return (
    <div style={{
      maxWidth: '600px',
      margin: '50px auto',
      padding: '30px',
      borderRadius: '15px',
      background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
      boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
      color: '#333'
    }}>
       <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>📞 Contact Page</h2>
       <h2 style={{ fontSize: '22px', marginBottom: '20px' }}>Hotline: 0976067728</h2>
       <a 
         href="https://www.facebook.com/share/1D2cosJXbR/" 
         target="_blank" 
         rel="noreferrer"
         style={{
           display: 'inline-block',
           padding: '10px 20px',
           borderRadius: '8px',
           backgroundColor: '#1877f2',
           color: '#fff',
           fontWeight: 'bold',
           textDecoration: 'none',
           transition: '0.3s'
         }}
       >
         Facebook Chủ Shop
       </a>
    </div>
  )
}
