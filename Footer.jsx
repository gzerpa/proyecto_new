import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#000000',
      borderTop: '1px solid #222222',
      color: '#666666',
      padding: '20px 10px',
      textAlign: 'center',
      fontSize: '0.9rem',
      marginTop: 'auto'
    }}>
      <p style={{ margin: '5px 0' }}>© {new Date().getFullYear()} PS5 Store Inc. Proyecto Final de React.</p>
      <p style={{ margin: '5px 0', color: '#333333' }}>
        “PlayStation”, “PS5” y “DualSense” son marcas comerciales registradas de Sony Interactive Entertainment Inc.
      </p>
    </footer>
  );
}