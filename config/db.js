const {mongoose} = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Database connected ebuka successfully');
    }catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};
module.exports = connectDB;