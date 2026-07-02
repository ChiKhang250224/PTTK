import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminSuppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', contactInfo: '', address: '' });

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get('http://localhost:8080/api/admin/suppliers').then(res => setSuppliers(res.data));
  };

  const submit = () => {
    if (form.id) {
      axios.put(`http://localhost:8080/api/admin/suppliers/${form.id}`, form).then(() => {
        load();
        reset();
      });
    } else {
      axios.post('http://localhost:8080/api/admin/suppliers', form).then(() => {
        load();
        reset();
      });
    }
  };

  const reset = () => {
    setForm({ id: null, name: '', contactInfo: '', address: '' });
  };

  const edit = (s) => {
    setForm(s);
  };

  const remove = (id) => {
    if(window.confirm('Xóa nhà cung cấp này?')) {
      axios.delete(`http://localhost:8080/api/admin/suppliers/${id}`).then(() => load());
    }
  };

  return (
    <div>
      <h2>Quản lý Nhà Cung Cấp (Nguồn nhập hàng)</h2>
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>{form.id ? 'Sửa thông tin' : 'Thêm Nhà cung cấp mới'}</h3>
        <input placeholder="Tên nhà cung cấp" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{marginRight: '10px'}} />
        <input placeholder="Số điện thoại / Email" value={form.contactInfo} onChange={e => setForm({...form, contactInfo: e.target.value})} style={{marginRight: '10px'}} />
        <input placeholder="Địa chỉ" value={form.address} onChange={e => setForm({...form, address: e.target.value})} style={{marginRight: '10px', width: '300px'}} />
        <button onClick={submit}>{form.id ? 'Cập nhật' : 'Thêm mới'}</button>
        {form.id && <button onClick={reset} style={{marginLeft: '5px'}}>Hủy sửa</button>}
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1" cellPadding="8">
        <thead style={{background: '#f4f4f4'}}>
          <tr><th>ID</th><th>Tên NCC</th><th>Liên hệ</th><th>Địa chỉ</th><th>Thao tác</th></tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td style={{fontWeight: 'bold'}}>{s.name}</td>
              <td>{s.contactInfo}</td>
              <td>{s.address}</td>
              <td>
                <button onClick={() => edit(s)} style={{marginRight: '5px'}}>Sửa</button>
                <button onClick={() => remove(s.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
