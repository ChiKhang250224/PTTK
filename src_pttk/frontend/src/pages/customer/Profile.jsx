import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [profile, setProfile] = useState({});

  useEffect(() => {
    if(user) {
      axios.get(`http://localhost:8080/api/customer/profile/${user.id}`).then(res => setProfile(res.data));
    }
  }, []);

  const save = () => {
    axios.put(`http://localhost:8080/api/customer/profile/${user.id}`, profile).then(res => {
      alert('Updated!');
    });
  };

  if(!user) return <div>Please login</div>;

  return (
    <div>
      <h2>My Profile</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <label>Email: <input value={profile.email || ''} readOnly disabled/></label>
        <label>Full Name: <input value={profile.fullName || ''} onChange={e=>setProfile({...profile, fullName: e.target.value})}/></label>
        <label>Phone: <input value={profile.phone || ''} onChange={e=>setProfile({...profile, phone: e.target.value})}/></label>
        <button onClick={save}>Save Profile</button>
      </div>
    </div>
  );
}
