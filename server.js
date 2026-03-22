const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 静态文件服务
app.use(express.static(path.join(__dirname, 'dist')));

// 健康检查端点（Railway 必需）
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok',
    timestamp: new Date(),
    uptime: process.uptime()
  });
});

// API 信息端点
app.get('/api/info', (req, res) => {
  res.json({
    success: true,
    name: 'MindHive',
    version: '0.1.0',
    description: 'AI-powered personal knowledge management web application',
    timestamp: new Date()
  });
});

// 所有其他路由返回 index.html (SPA 支持)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 启动服务器（绑定 0.0.0.0 是 Railway 必需的）
app.listen(PORT, '0.0.0.0', () => {
  console.log('========================================');
  console.log('🐝 MindHive Server Started!');
  console.log('========================================');
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`💚 Health: http://localhost:${PORT}/health`);
  console.log('========================================');
});
