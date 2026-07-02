import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    axios.get(`http://localhost:8080/api/products/${id}`).then(res => setProduct(res.data));
    loadReviews();
  }, [id]);

  const loadReviews = () => {
    axios.get(`http://localhost:8080/api/customer/reviews/${id}`).then(res => setReviews(res.data));
    axios.get(`http://localhost:8080/api/customer/reviews/${id}/average`).then(res => setAvgRating(res.data));
  };

  const addToCart = () => {
    if (!user) {
      alert("Vui lòng đăng nhập!");
      nav('/login');
      return;
    }
    axios.post(`http://localhost:8080/api/customer/cart/${user.id}/add`, { productId: product.id, quantity: 1 })
      .then(() => {
        alert("Đã thêm vào giỏ hàng");
        nav('/cart');
      })
      .catch(() => alert("Lỗi khi thêm vào giỏ hàng!"));
  };

  const toggleWishlist = () => {
    if (!user) {
      alert("Vui lòng đăng nhập!");
      nav('/login');
      return;
    }
    axios.post(`http://localhost:8080/api/customer/wishlist`, { userId: user.id, productId: product.id })
      .then(res => {
        if(res.data) alert("Đã thêm vào Wishlist");
        else alert("Đã xoá khỏi Wishlist");
      });
  };

  const submitReview = () => {
    if(!user) return alert("Vui lòng đăng nhập!");
    axios.post(`http://localhost:8080/api/customer/reviews`, {
      userId: user.id,
      productId: product.id,
      rating: reviewForm.rating,
      comment: reviewForm.comment
    }).then(() => {
      setReviewForm({ rating: 5, comment: '' });
      loadReviews();
      alert("Cảm ơn bạn đã đánh giá!");
    });
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', gap: '30px', marginBottom: '40px' }}>
        <img src={product.imageUrl} alt={product.name} style={{ width: '400px', borderRadius: '8px' }} />
        <div>
          <h1>{product.name}</h1>
          <div style={{ color: '#f39c12', fontSize: '1.2em' }}>
            ⭐ {avgRating > 0 ? `${avgRating} / 5` : 'Chưa có đánh giá'} 
            <span style={{ color: 'gray', fontSize: '0.8em', marginLeft: '10px' }}>({reviews.length} đánh giá)</span>
          </div>
          <h2 style={{ color: 'red', margin: '20px 0' }}>{product.price} VNĐ</h2>
          <p>Mô tả chi tiết sản phẩm khô dinh dưỡng, thơm ngon.</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button className="btn" onClick={addToCart}>Thêm vào giỏ hàng</button>
            <button className="btn" onClick={toggleWishlist} style={{background: 'pink', color: 'red'}}>❤️ Yêu thích</button>
          </div>
        </div>
      </div>

      <hr />
      <h3>Đánh giá sản phẩm ({reviews.length})</h3>
      
      <div style={{ marginBottom: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
        <h4>Viết đánh giá</h4>
        <select value={reviewForm.rating} onChange={e=>setReviewForm({...reviewForm, rating: e.target.value})}>
          <option value="5">5 Sao (Tuyệt vời)</option>
          <option value="4">4 Sao (Khá tốt)</option>
          <option value="3">3 Sao (Bình thường)</option>
          <option value="2">2 Sao (Kém)</option>
          <option value="1">1 Sao (Tệ)</option>
        </select>
        <br/><br/>
        <textarea rows="3" style={{width: '100%'}} placeholder="Cảm nhận của bạn..." value={reviewForm.comment} onChange={e=>setReviewForm({...reviewForm, comment: e.target.value})}></textarea>
        <br/>
        <button onClick={submitReview}>Gửi đánh giá</button>
      </div>

      <div>
        {reviews.map(r => (
          <div key={r.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
            <strong>⭐ {r.rating} / 5</strong>
            <p>{r.comment}</p>
            <small style={{ color: 'gray' }}>Ngày: {new Date(r.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}