import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/api/products').then(res => {
      if (res.data.length === 0) {
        axios.post('http://localhost:8080/api/setup').then(() => {
           window.location.reload();
        });
      } else {
        setProducts(res.data);
      }
    }).catch(err => console.error(err));
  }, []);

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="header">Danh sách sản phẩm</h1>
        <input 
          type="text" 
          placeholder="Tìm kiếm sản phẩm..." 
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', width: '250px' }}
        />
      </div>
      <div className="grid">
        {filteredProducts.map(p => (
          <div className="card" key={p.id}>
            <img src={p.imageUrl} alt={p.name} />
            <h3>{p.name}</h3>
            <p style={{ color: 'red', fontWeight: 'bold' }}>{p.price} VNĐ</p>
            <Link to={`/product/${p.id}`}><button className="btn">Xem chi tiết</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}