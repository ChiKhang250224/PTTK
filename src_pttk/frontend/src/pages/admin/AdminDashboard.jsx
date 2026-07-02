import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function AdminDashboard() {
  const [chartsData, setChartsData] = useState({ revenueData: [], productData: [] });

  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/statistics/charts')
      .then(res => setChartsData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <Link to="/admin/products"><button>Quản lý Sản phẩm</button></Link>
        <Link to="/admin/orders"><button>Quản lý Đơn hàng</button></Link>
      </div>
      
      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
        <div>
          <h3>Biểu đồ Doanh thu theo tháng (Cột)</h3>
          <BarChart width={500} height={300} data={chartsData.revenueData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#8884d8" name="Doanh thu (VNĐ)" />
          </BarChart>
        </div>

        <div>
          <h3>Tỷ trọng Bán chạy theo Sản phẩm (Tròn)</h3>
          <PieChart width={400} height={300}>
            <Pie
              data={chartsData.productData}
              cx={200}
              cy={150}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {chartsData.productData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
}
