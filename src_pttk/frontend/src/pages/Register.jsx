import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const nav = useNavigate();

  const handleRegister = async () => {
    if(!form.fullName || !form.email || !form.password) {
      return alert("Vui lòng nhập đầy đủ thông tin!");
    }
    try {
      await axios.post('http://localhost:8080/api/auth/register', form);
      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      nav('/login');
    } catch(err) {
      alert('Lỗi đăng ký, email có thể đã tồn tại.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h1 className="header">Đăng ký tài khoản</h1>
      <input className="input" type="text" placeholder="Họ và tên" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} />
      <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input className="input" type="password" placeholder="Mật khẩu" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
      
      <button className="btn" style={{ width: '100%', marginBottom: '15px' }} onClick={handleRegister}>Đăng ký</button>
      
      <p>
        Đã có tài khoản? <Link to="/login" style={{ color: 'orange', fontWeight: 'bold' }}>Đăng nhập ngay</Link>
      </p>
    </div>
  );
}
