import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Checkout() {
  const [address, setAddress] = useState('');
  const [voucherCode, setVoucherCode] = useState('');
  const [discountValue, setDiscountValue] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:8080/api/customer/cart/${user.id}`).then(res => {
        setCartItems(res.data.items || []);
      });
    } else {
      nav('/login');
    }
  }, []);

  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const finalAmount = Math.max(0, total - discountValue);

  const applyVoucher = async () => {
    try {
      const res = await axios.post('http://localhost:8080/api/customer/discount/check', { code: voucherCode });
      if (res.data && res.data.isActive) {
        setDiscountValue(res.data.value);
        alert(`Áp dụng thành công! Giảm ${res.data.value} VNĐ`);
      } else {
        alert('Mã không hợp lệ hoặc đã hết hạn!');
        setDiscountValue(0);
      }
    } catch(err) {
      alert('Lỗi kiểm tra mã');
      setDiscountValue(0);
    }
  };

  const handleOrder = async () => {
    const orderData = {
      userId: user.id,
      note: address,
      totalAmount: total,
      finalAmount: finalAmount
    };
    try {
      await axios.post('http://localhost:8080/api/order', orderData);
      // Xóa giỏ hàng trên Server sau khi đặt hàng
      await axios.delete(`http://localhost:8080/api/customer/cart/${user.id}/clear`);
      
      alert('Đặt hàng thành công!');
      nav('/');
    } catch(err) {
      alert('Lỗi đặt hàng');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h1 className="header">Thanh toán</h1>
      
      <div style={{ background: '#f9f9f9', padding: '15px', marginBottom: '15px', borderRadius: '5px' }}>
        <h3>Tóm tắt đơn hàng</h3>
        <p>Tổng tiền hàng: <strong>{total} VNĐ</strong></p>
        <p>Giảm giá (Voucher): <strong style={{color:'red'}}>- {discountValue} VNĐ</strong></p>
        <hr />
        <h3>Thành tiền: <strong style={{color:'green'}}>{finalAmount} VNĐ</strong></h3>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Nhập mã voucher (VD: GIAM10K)" 
          className="input" 
          style={{ flex: 1, margin: 0 }}
          value={voucherCode} 
          onChange={e => setVoucherCode(e.target.value)} 
        />
        <button className="btn" onClick={applyVoucher}>Áp dụng</button>
      </div>

      <textarea className="input" placeholder="Địa chỉ giao hàng" rows="4" value={address} onChange={e => setAddress(e.target.value)}></textarea>
      
      <select className="input">
        <option>Thanh toán khi nhận hàng (COD)</option>
        <option>Thanh toán Online (MoMo, VNPAY)</option>
      </select>
      
      <button className="btn" style={{ width: '100%' }} onClick={handleOrder}>Xác nhận đặt hàng</button>
    </div>
  );
}