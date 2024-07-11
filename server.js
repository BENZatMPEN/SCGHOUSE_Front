const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();

// Serve React static files
app.use(express.static(path.join(__dirname, 'build')));

// Proxy /api requests to Node-RED
app.use('/api', createProxyMiddleware({ 
    target: 'http://node-red-host:2300',  // แก้ไข URL ให้ตรงกับ host ของ Node-RED
    changeOrigin: true,
    pathRewrite: {
        '^/api': '/' // ลบ /api จาก URL ก่อนส่งไปยัง Node-RED
    }
}));

// Handle React routing, return all requests to React app
app.get('*', function(req, res) {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

// ใช้พอร์ต 80 หรือพอร์ตที่กำหนดใน environment variable
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server is running on port ${port}`));