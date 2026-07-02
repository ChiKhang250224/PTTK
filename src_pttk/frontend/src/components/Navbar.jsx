import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem('user');
    nav('/login');
  };

  return (
    <nav style={{ background: '#333', padding: '1rem', color: '#fff', display: 'flex', gap: '1rem' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
      <Link to="/cart" style={{ color: '#fff', textDecoration: 'none' }}>Cart</Link>
      <div style={{ flex: 1 }}></div>
      {user ? (
        <>
          <span style={{ marginRight: '10px' }}>Hello, {user.email}</span>
          <Link to="/wishlist" style={{ color: '#fff', textDecoration: 'none' }}>Wishlist</Link>
          <Link to="/my-orders" style={{ color: '#fff', textDecoration: 'none' }}>Orders</Link>
          <Link to="/profile" style={{ color: '#fff', textDecoration: 'none' }}>Profile</Link>
          { (user.role === 'ADMIN' || user.email === 'admin@gmail.com') && (
            <>
              <span style={{ color: 'yellow', marginLeft: '20px' }}>[Admin]</span>
              <Link to="/admin" style={{ color: 'orange', textDecoration: 'none' }}>Dashboard</Link>
              <Link to="/admin/products" style={{ color: 'orange', textDecoration: 'none' }}>Products</Link>
              <Link to="/admin/orders" style={{ color: 'orange', textDecoration: 'none' }}>Orders</Link>
              <Link to="/admin/vouchers" style={{ color: 'orange', textDecoration: 'none' }}>Vouchers</Link>
              <Link to="/admin/suppliers" style={{ color: 'orange', textDecoration: 'none' }}>Suppliers</Link>
            </>
          )}
          <button onClick={logout} style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>Logout</button>
        </>
      ) : (
        <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
      )}
    </nav>
  );
}
