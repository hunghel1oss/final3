const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
  
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Lỗi validation',
        errors: Object.values(err.errors).map(e => e.message)
      });
    }
  
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu đã tồn tại',
        field: Object.keys(err.keyPattern)[0]
      });
    }
  
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID không hợp lệ'
      });
    }
  
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: err.message
    });
  };
  
  module.exports = errorHandler;
  