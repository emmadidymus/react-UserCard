import React from 'react';
import UserCard from './UserCard';

export default function App() {
  return (
    <div>
      <UserCard
        name="Emmanuel"
        role="Frontend Developer"
        avatar="https://i.pravatar.cc/150?img=3"
      />
      <UserCard
        name="Alex"
        role="UI/UX Designer"
        avatar="https://i.pravatar.cc/150?img=5"
      />
    </div>
  );
}
