import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDiscounts() {
  const [discounts, setDiscounts] = useState([]);
  const [form, setForm] = useState({ code: '', value: 0, isActive: true });

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get('http://localhost:8080/api/admin/discounts').then(res => setDiscounts(res.data));
  };

  const submit = () => {
    axios.post('http://localhost:8080/api/admin/discounts', form).then(() => {
      load();
      setForm({ code: '', value: 0, isActive: true });
    });
  };

  return (
    <div>
      <h2>Quản lý Voucher (Khuyến mãi)</h2>
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <input placeholder="Mã Voucher (VD: GIAM10K)" value={form.code} onChange={e => setForm({...form, code: e.target.value})} style={{marginRight: '10px'}} />
        <input type="number" placeholder="Số tiền giảm (VNĐ)" value={form.value} onChange={e => setForm({...form, value: e.target.value})} style={{marginRight: '10px'}} />
        <label style={{marginRight: '10px'}}>
          Kích hoạt: <input type="checkbox" checked={form.isActive} onChange={e => setForm({...form, isActive: e.target.checked})} />
        </label>
        <button onClick={submit}>Tạo Voucher</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1" cellPadding="8">
        <thead style={{background: '#f4f4f4'}}>
          <tr><th>ID</th><th>Mã Code</th><th>Giảm giá (VNĐ)</th><th>Trạng thái</th></tr>
        </thead>
        <tbody>
          {discounts.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td><td><strong>{d.code}</strong></td><td>{d.value}</td>
              <td style={{ color: d.isActive ? 'green' : 'red' }}>{d.isActive ? 'Đang hoạt động' : 'Đã khóa'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
