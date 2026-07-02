import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState({});

  useEffect(() => {
    if(user) {
      axios.get(`http://localhost:8080/api/customer/wishlist/${user.id}`).then(res => {
        setWishlist(res.data);
        // Load product details
        res.data.forEach(item => {
          axios.get(`http://localhost:8080/api/products/${item.productId}`).then(pres => {
            setProducts(prev => ({...prev, [item.productId]: pres.data}));
          });
        });
      });
    }
  }, []);

  if(!user) return <div>Please login</div>;

  return (
    <div>
      <h2>My Wishlist</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {wishlist.map(w => {
          const p = products[w.productId];
          return p ? (
            <div key={w.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
              <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              <h4>{p.name}</h4>
              <Link to={`/product/${p.id}`}><button>View Product</button></Link>
            </div>
          ) : <div key={w.id}>Loading...</div>;
        })}
      </div>
    </div>
  );
}
