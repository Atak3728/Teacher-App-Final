const sequelize = require('./database');
const Course = require('./models/Course');
const Student = require('./models/Student');
const Financial = require('./models/Financial');

const seedDatabase = async () => {
  await sequelize.sync({ force: true });

  // Courses
  const algebra = await Course.create({ name: 'Introduction to Algebra', startDate: '2024-08-01', endDate: '2024-12-15', status: 'Active' });
  const history = await Course.create({ name: 'History 101', startDate: '2024-01-15', endDate: '2024-05-30', status: 'Completed' });
  const physics = await Course.create({ name: 'Advanced Physics', startDate: '2024-08-01', endDate: '2024-12-15', status: 'Active' });

  // Students for Algebra
  await Student.create({ name: 'Olivia Chen', phone: '(555) 123-4567', parentContact: 'Grace Chen', status: 'Active', attendancePercentage: 98, paymentStatus: 'Paid', CourseId: algebra.id });
  await Student.create({ name: 'Ben Carter', phone: '(555) 987-6543', parentContact: 'Michael Carter', status: 'Active', attendancePercentage: 92, paymentStatus: 'Unpaid', CourseId: algebra.id });
  await Student.create({ name: 'Sophia Rodriguez', phone: '(555) 234-5678', parentContact: 'Isabella Rodriguez', status: 'Dropped', attendancePercentage: 34, paymentStatus: 'Partial', CourseId: algebra.id });
  await Student.create({ name: 'Liam Goldberg', phone: '(555) 876-5432', parentContact: 'Noah Goldberg', status: 'Active', attendancePercentage: 100, paymentStatus: 'Paid', CourseId: algebra.id });

  // Financials
  await Financial.create({ totalRevenue: 8500, advances: 2000, expectedTotal: 12000, balance: 6500 });

  console.log('Database seeded successfully');
};

seedDatabase();
