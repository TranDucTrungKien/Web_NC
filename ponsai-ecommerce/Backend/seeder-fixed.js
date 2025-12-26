const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./src/models/User.model');
const Category = require('./src/models/Category.model');
const Product = require('./src/models/Product.model');
const Blog = require('./src/models/Blog.model');

mongoose.connect(process.env.MONGODB_URI);

const users = [
  {
    firstName: 'Admin',
    lastName: 'Ponsai',
    email: 'admin@ponsai.com',
    password: 'Admin@123',
    role: 'admin',
    isActive: true
  },
  {
    firstName: 'Nguyễn',
    lastName: 'Văn A',
    email: 'user@ponsai.com',
    password: 'User@123',
    role: 'user',
    isActive: true
  }
];

const categories = [
  {
    name: 'Bonsai Mini',
    slug: 'bonsai-mini',
    description: 'Các loại bonsai mini để bàn, dễ chăm sóc',
    image: 'https://images.unsplash.com/photo-1567331711402-509c12c41959?w=400',
    order: 1,
    isActive: true
  },
  {
    name: 'Bonsai Tùng',
    slug: 'bonsai-tung',
    description: 'Các loại bonsai tùng la hán, tùng thơm',
    image: 'https://images.unsplash.com/photo-1599598177991-ec67b5c37318?w=400',
    order: 2,
    isActive: true
  },
  {
    name: 'Bonsai Mai',
    slug: 'bonsai-mai',
    description: 'Các loại bonsai mai vàng, mai chiếu thủy',
    image: 'https://images.unsplash.com/photo-1604762525953-fd6d3f2c0b5e?w=400',
    order: 3,
    isActive: true
  },
  {
    name: 'Bonsai Đa',
    slug: 'bonsai-da',
    description: 'Các loại bonsai đa, si, sanh',
    image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400',
    order: 4,
    isActive: true
  },
  {
    name: 'Chậu Bonsai',
    slug: 'chau-bonsai',
    description: 'Chậu gốm, chậu đất nung cho bonsai',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
    order: 5,
    isActive: true
  },
  {
    name: 'Phụ Kiện',
    slug: 'phu-kien',
    description: 'Dụng cụ, đất, phân bón cho bonsai',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
    order: 6,
    isActive: true
  }
];

const seedUsers = async () => {
  await User.deleteMany();
  for (let user of users) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
    await User.create(user);
  }
  console.log('✅ Users seeded');
};

const seedCategories = async () => {
  await Category.deleteMany();
  const createdCategories = await Category.insertMany(categories);
  console.log('✅ Categories seeded');
  return createdCategories.map(c => c._id);
};

const seedProducts = async (categoryIds) => {
  await Product.deleteMany();
  
  const products = [
    {
      name: 'Bonsai Tùng La Hán Mini',
      slug: 'bonsai-tung-la-han-mini',
      sku: 'BTLH001',
      description: 'Bonsai tùng la hán mini để bàn, thích hợp trang trí văn phòng.',
      shortDescription: 'Bonsai tùng la hán mini, dáng đẹp, dễ chăm sóc',
      price: 1500000,
      salePrice: 1200000,
      images: [{ url: 'https://images.unsplash.com/photo-1599598177991-ec67b5c37318?w=600', alt: 'Tùng La Hán', isPrimary: true }],
      category: categoryIds[1],
      stock: 25,
      featured: true
    },
    {
      name: 'Bonsai Mai Chiếu Thủy',
      slug: 'bonsai-mai-chieu-thuy',
      sku: 'BMC001',
      description: 'Bonsai mai chiếu thủy nở hoa trắng tinh khiết.',
      shortDescription: 'Mai chiếu thủy hoa trắng tinh khôi',
      price: 2000000,
      images: [{ url: 'https://images.unsplash.com/photo-1604762525953-fd6d3f2c0b5e?w=600', alt: 'Mai', isPrimary: true }],
      category: categoryIds[2],
      stock: 15,
      featured: true
    },
    {
      name: 'Bonsai Linh Sam',
      slug: 'bonsai-linh-sam',
      sku: 'BLS001',
      description: 'Bonsai linh sam với dáng cây cổ thụ, rễ nổi đẹp.',
      shortDescription: 'Linh sam dáng cổ thụ quý hiếm',
      price: 3500000,
      salePrice: 2800000,
      images: [{ url: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=600', alt: 'Linh Sam', isPrimary: true }],
      category: categoryIds[3],
      stock: 8,
      featured: true
    },
    {
      name: 'Bonsai Kim Tiền Mini',
      slug: 'bonsai-kim-tien-mini',
      sku: 'BKT001',
      description: 'Bonsai kim tiền mini để bàn làm việc, rất dễ chăm sóc.',
      shortDescription: 'Kim tiền mini mang tài lộc',
      price: 350000,
      images: [{ url: 'https://images.unsplash.com/photo-1567331711402-509c12c41959?w=600', alt: 'Kim Tiền', isPrimary: true }],
      category: categoryIds[0],
      stock: 50,
      featured: false
    },
    {
      name: 'Chậu Gốm Men Xanh',
      slug: 'chau-gom-men-xanh',
      sku: 'CG001',
      description: 'Chậu gốm men xanh ngọc bích, thủ công từ Bát Tràng.',
      shortDescription: 'Chậu gốm Bát Tràng cao cấp',
      price: 450000,
      salePrice: 380000,
      images: [{ url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600', alt: 'Chậu', isPrimary: true }],
      category: categoryIds[4],
      stock: 30,
      featured: false
    },
    {
      name: 'Bộ Dụng Cụ Bonsai',
      slug: 'bo-dung-cu-bonsai',
      sku: 'DC001',
      description: 'Bộ dụng cụ bonsai 10 món chuyên nghiệp.',
      shortDescription: 'Bộ 10 dụng cụ bonsai chuyên nghiệp',
      price: 850000,
      images: [{ url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600', alt: 'Dụng cụ', isPrimary: true }],
      category: categoryIds[5],
      stock: 20,
      featured: false
    }
  ];
  
  await Product.insertMany(products);
  console.log('✅ Products seeded');
};

const seedBlogs = async () => {
  await Blog.deleteMany();
  
  // Get a user to use as author
  const admin = await User.findOne({ role: 'admin' });
  
  const blogs = [
    {
      title: 'Hướng Dẫn Chăm Sóc Bonsai',
      slug: 'huong-dan-cham-soc-bonsai',
      excerpt: 'Tìm hiểu những kiến thức cơ bản về cách chăm sóc bonsai.',
      content: '<h2>Vị trí đặt cây</h2><p>Hầu hết các loại bonsai cần ánh sáng tự nhiên.</p>',
      featuredImage: 'https://images.unsplash.com/photo-1567331711402-509c12c41959?w=800',
      category: 'Bonsai Care',
      author: admin._id,
      tags: ['bonsai', 'chăm sóc'],
      isPublished: true
    }
  ];
  
  await Blog.insertMany(blogs);
  console.log('✅ Blogs seeded');
};

const seedAll = async () => {
  try {
    console.log('🌱 Starting database seed...\n');
    await seedUsers();
    const categoryIds = await seedCategories();
    await seedProducts(categoryIds);
    await seedBlogs();
    console.log('\n🎉 Database seeded successfully!');
    console.log('\nLogin credentials:\n   Admin: admin@ponsai.com / Admin@123\n   User: user@ponsai.com / User@123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seedAll();
