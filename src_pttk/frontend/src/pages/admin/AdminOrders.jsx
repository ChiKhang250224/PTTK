import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get('http://localhost:8080/api/admin/orders').then(res => setOrders(res.data));
  };

  const updateStatus = (id, status) => {
    let rejectReason = '';
    if (status === 'REFUND_REJECTED') {
      rejectReason = window.prompt("Vui lòng nhập lý do từ chối hoàn tiền:");
      if (!rejectReason || rejectReason.trim() === '') {
        alert("Bắt buộc phải nhập lý do từ chối!");
        load(); // Reset UI
        return;
      }
    }
    axios.put(`http://localhost:8080/api/admin/orders/${id}/status`, { status, rejectReason }).then(() => load());
  };

  return (
    <div>
      <h2>Quản lý Đơn hàng</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1" cellPadding="8">
        <thead style={{background: '#f4f4f4'}}>
          <tr><th>Mã Đơn</th><th>Tổng Tiền</th><th>Trạng thái hiện tại</th><th>Lý do hoàn tiền (Nếu có)</th><th>Cập nhật Trạng thái</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.orderCode}</td><td>{o.finalAmount} VNĐ</td>
              <td style={{fontWeight: 'bold'}}>
                {o.status === 'RETURN_REQUESTED' ? <span style={{color: 'purple'}}>Yêu cầu hoàn tiền</span> : o.status}
              </td>
              <td>
                {o.status === 'RETURN_REQUESTED' && o.refundReason && (
                  <div style={{ background: '#ffe4e1', padding: '5px', borderRadius: '4px', fontSize: '0.9em' }}>
                    <p style={{ margin: '0 0 5px 0' }}><strong>Lý do:</strong> {o.refundReason}</p>
                    {o.refundImageUrl && <a href={o.refundImageUrl} target="_blank" rel="noreferrer" style={{color: 'blue'}}>Xem ảnh chứng minh</a>}
                  </div>
                )}
              </td>
              <td>
                <select value={o.status || 'PENDING'} onChange={(e) => updateStatus(o.id, e.target.value)}>
                  <option value="PENDING">PENDING (Chờ xử lý)</option>
                  <option value="SHIPPING">SHIPPING (Đang giao)</option>
                  <option value="COMPLETED">COMPLETED (Hoàn thành)</option>
                  <option value="CANCELLED">CANCELLED (Đã hủy)</option>
                  <option value="RETURN_REQUESTED" disabled>RETURN_REQUESTED (Yêu cầu trả hàng)</option>
                  <option value="REFUNDED">REFUNDED (Đã hoàn tiền)</option>
                  <option value="REFUND_REJECTED">REFUND_REJECTED (Từ chối hoàn tiền)</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
