import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, []);

  const loadCart = () => {
    axios.get(`http://localhost:8080/api/customer/cart/${user.id}`).then(res => {
      setCartItems(res.data.items || []);
    });
  };

  const removeItem = (productId) => {
    axios.delete(`http://localhost:8080/api/customer/cart/${user.id}/remove/${productId}`)
      .then(() => loadCart());
  };

  if (!user) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Vui lòng đăng nhập để xem giỏ hàng</h2>
      <button className="btn" onClick={() => nav('/login')}>Đăng nhập ngay</button>
    </div>;
  }

  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div>
      <h1 className="header">Giỏ hàng của bạn</h1>
      {cartItems.length === 0 ? <p>Giỏ hàng trống.</p> : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #ccc', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '60px', height: '60px', borderRadius: '5px' }} />
                <div>
                  <h3 style={{ margin: 0 }}>{item.product.name}</h3>
                  <p style={{ margin: '5px 0 0 0', color: 'gray' }}>Số lượng: {item.quantity}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>{item.product.price * item.quantity} VNĐ</p>
                <button onClick={() => removeItem(item.product.id)} style={{ background: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>Xóa</button>
              </div>
            </div>
          ))}
          <h2 style={{ textAlign: 'right', marginTop: '20px' }}>Tổng: {total} VNĐ</h2>
          <button className="btn" style={{ width: '100%', marginTop: '20px' }} onClick={() => nav('/checkout')}>Tiến hành đặt hàng</button>
        </div>
      )}
    </div>
  );
}