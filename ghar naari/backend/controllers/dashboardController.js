const Product = require("../models/Product");

// GET DASHBOARD STATS
const getDashboardStats = async (req, res) => {
  try {
    // 1. Database Counts (Only tracking active Products now)
    const totalProducts = await Product.countDocuments();

    // 2. Featured Products Count
    const featuredProducts = await Product.countDocuments({
      featured: true,
    });

    // 3. Cleaned Up Features (Hardcoded to 0 since models are deleted)
    const totalServices = 0;
    const totalProjects = 0;
    const featuredServices = 0;

    // 4. Send Response back to Frontend
    res.status(200).json({
      totalProducts,
      totalServices,
      totalProjects,
      featuredProducts,
      featuredServices,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};