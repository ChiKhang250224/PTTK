import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('test@gmail.com');
  const [password, setPassword] = useState('123456');
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      alert('Đăng nhập thành công');
      nav('/');
    } catch(err) {
      alert('Sai email hoặc mật khẩu. Bấm nút Khởi tạo dữ liệu trước nếu chưa có user mẫu.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h1 className="header">Đăng nhập</h1>
      <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="input" type="password" placeholder="Mật khẩu" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn" style={{ width: '100%' }} onClick={handleLogin}>Đăng nhập</button>
      
      <p style={{ marginTop: '15px' }}>
        Chưa có tài khoản? <Link to="/register" style={{ color: 'orange', fontWeight: 'bold' }}>Đăng ký ngay</Link>
      </p>

      <p style={{ marginTop: '10px', color: 'gray' }}>
         (Dữ liệu mẫu: test@gmail.com / 123456)
      </p>
    </div>
  );
}