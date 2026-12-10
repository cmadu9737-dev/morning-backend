require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoute = require('./route/userRoute');
const blogRoute = require('./route/blogRoute');
const productRoute = require('./route/productRoute');
const app = express();
// middleware
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT
//home route
app.get('/', (req, res) => {
    res.send('Hello, Whoba ogo FOUNDATION');
});
// user routes
app.use("/api/users", userRoute);
// blog routes
app.use("/api/blogs", blogRoute);
// product routes
app.use("/api/products", productRoute);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
// connect to database

connectDB();