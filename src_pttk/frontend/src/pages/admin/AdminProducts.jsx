import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', price: 0, stock: 0, imageUrl: '' });

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get('http://localhost:8080/api/products').then(res => setProducts(res.data));
  };

  const submit = () => {
    if (form.id) {
      axios.put(`http://localhost:8080/api/admin/products/${form.id}`, form).then(() => {
        load();
        reset();
      });
    } else {
      axios.post('http://localhost:8080/api/admin/products', form).then(() => {
        load();
        reset();
      });
    }
  };

  const reset = () => {
    setForm({ id: null, name: '', price: 0, stock: 0, imageUrl: '' });
  };

  const edit = (p) => {
    setForm(p);
  };

  const remove = (id) => {
    if(window.confirm('Delete?')) {
      axios.delete(`http://localhost:8080/api/admin/products/${id}`).then(() => load());
    }
  };

  const getStatus = (stock) => {
    if (stock <= 0) return <span style={{color: 'red', fontWeight: 'bold'}}>Hết hàng</span>;
    if (stock <= 5) return <span style={{color: 'orange', fontWeight: 'bold'}}>Sắp hết ({stock})</span>;
    return <span style={{color: 'green'}}>Còn hàng ({stock})</span>;
  };

  return (
    <div>
      <h2>Quản lý Sản phẩm</h2>
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>{form.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h3>
        <input placeholder="Tên SP" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{marginRight: '10px'}} />
        <input type="number" placeholder="Giá" value={form.price} onChange={e => setForm({...form, price: e.target.value})} style={{marginRight: '10px'}} />
        <input type="number" placeholder="Số lượng tồn" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} style={{marginRight: '10px'}} />
        <input placeholder="Image URL" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} style={{marginRight: '10px'}} />
        <button onClick={submit}>{form.id ? 'Cập nhật' : 'Thêm mới'}</button>
        {form.id && <button onClick={reset} style={{marginLeft: '5px'}}>Hủy sửa</button>}
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} border="1" cellPadding="8">
        <thead style={{background: '#f4f4f4'}}>
          <tr><th>ID</th><th>Tên SP</th><th>Giá</th><th>Trạng thái tồn kho</th><th>Thao tác</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.name}</td><td>{p.price}</td>
              <td>{getStatus(p.stock)}</td>
              <td>
                <button onClick={() => edit(p)} style={{marginRight: '5px'}}>Sửa</button>
                <button onClick={() => remove(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
