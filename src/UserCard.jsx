import React from 'react';

function UserCard({ name, role, avatar }) {
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '10px',
    width: '250px',
    margin: '20px auto',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0px 2px 8px rgba(0,0,0,0.1)',
  };

  const imgStyle = {
    width: '80px',
    borderRadius: '50%',
    marginBottom: '10px',
  };

  return (
    <div style={cardStyle}>
      <img src={avatar} alt={name} style={imgStyle} />
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default UserCard;
