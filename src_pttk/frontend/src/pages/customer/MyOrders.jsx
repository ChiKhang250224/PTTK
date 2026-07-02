import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MyOrders() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [orders, setOrders] = useState([]);
  const [refundData, setRefundData] = useState({ orderId: null, reason: '', imageUrl: '' });

  useEffect(() => {
    if(user) {
      load();
    }
  }, []);

  const load = () => {
    axios.get(`http://localhost:8080/api/customer/orders/${user.id}`).then(res => setOrders(res.data));
  };

  const cancel = (id) => {
    if(window.confirm('Hủy đơn hàng này?')) {
      axios.put(`http://localhost:8080/api/customer/orders/${id}/cancel`).then(() => load());
    }
  };

  const submitRefund = () => {
    if(!refundData.reason) return alert('Vui lòng nhập lý do hoàn tiền!');
    axios.put(`http://localhost:8080/api/customer/orders/${refundData.orderId}/refund`, {
      reason: refundData.reason,
      imageUrl: refundData.imageUrl
    }).then(() => {
      setRefundData({ orderId: null, reason: '', imageUrl: '' });
      load();
      alert('Đã gửi yêu cầu hoàn tiền!');
    });
  };

  if(!user) return <div>Please login</div>;

  return (
    <div>
      <h2>Đơn hàng của tôi (Lịch sử & Theo dõi)</h2>

      {refundData.orderId && (
        <div style={{ background: '#ffe4e1', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3>Yêu cầu hoàn tiền cho đơn hàng #{refundData.orderId}</h3>
          <input 
            type="text" 
            placeholder="Lý do hoàn tiền (VD: Sản phẩm bị lỗi...)" 
            value={refundData.reason} 
            onChange={e => setRefundData({...refundData, reason: e.target.value})}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <input 
            type="text" 
            placeholder="Link ảnh chứng minh (Không bắt buộc)" 
            value={refundData.imageUrl} 
            onChange={e => setRefundData({...refundData, imageUrl: e.target.value})}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <button onClick={submitRefund} style={{ background: 'red', color: 'white' }}>Gửi yêu cầu</button>
          <button onClick={() => setRefundData({ orderId: null, reason: '', imageUrl: '' })} style={{ marginLeft: '10px' }}>Hủy</button>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }} border="1" cellPadding="8">
        <thead style={{background: '#f4f4f4'}}>
          <tr><th>Mã Đơn</th><th>Tổng Tiền</th><th>Theo dõi (Trạng thái)</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          {orders.map(o => {
            let statusText = o.status;
            let statusColor = 'black';
            if (o.status === 'PENDING') { statusText = 'Chờ xử lý 📦'; statusColor = 'orange'; }
            else if (o.status === 'SHIPPING') { statusText = 'Đang giao 🚚'; statusColor = 'blue'; }
            else if (o.status === 'COMPLETED') { statusText = 'Hoàn thành ✅'; statusColor = 'green'; }
            else if (o.status === 'CANCELLED') { statusText = 'Đã hủy ❌'; statusColor = 'red'; }
            else if (o.status === 'RETURN_REQUESTED') { statusText = 'Yêu cầu hoàn tiền 🔄'; statusColor = 'purple'; }
            else if (o.status === 'REFUNDED') { statusText = 'Đã hoàn tiền 💸'; statusColor = 'gray'; }
            else if (o.status === 'REFUND_REJECTED') { statusText = 'Từ chối hoàn tiền ❌'; statusColor = 'red'; }

            return (
              <tr key={o.id}>
                <td>{o.orderCode}</td>
                <td>{o.finalAmount} VNĐ</td>
                <td style={{color: statusColor, fontWeight: 'bold'}}>
                  {statusText}
                  {o.status === 'REFUND_REJECTED' && o.rejectReason && (
                    <div style={{color: 'darkred', fontSize: '0.85em', marginTop: '5px', fontWeight: 'normal'}}>Lý do: {o.rejectReason}</div>
                  )}
                </td>
                <td>
                  {o.status === 'PENDING' && <button onClick={() => cancel(o.id)} style={{background: 'red', color: '#fff'}}>Hủy đơn</button>}
                  {o.status === 'COMPLETED' && <button onClick={() => setRefundData({ orderId: o.id, reason: '', imageUrl: '' })} style={{background: 'purple', color: '#fff'}}>Yêu cầu Hoàn tiền</button>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
