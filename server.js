const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan')


dotenv.config({ path: 'config.env' });
const ApiError = require("./utlis/apiError");
const globalError = require("./middlewares/errorMiddleware");
const dbConnection = require('./config/database');


const categoryRoute = require('./routes/categoryRoute');
const subCategoryRoute = require('./routes/subCategoryRoute');
const brandRoute = require('./routes/brandRoute');
const productRoute = require('./routes/productRoute');



dbConnection();

const app = express();


//middlewares
app.use(express.json());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan("dev"))
  console.log(`mode : ${process.env.NODE_ENV}`)
}


// routes 
app.use('/api/v1/categories', categoryRoute);
app.use('/api/v1/subcategories', subCategoryRoute);
app.use('/api/v1/brands', brandRoute);
app.use('/api/v1/products', productRoute);




app.all('*', (req, res, next) => {
  next(new ApiError(`Route Not Found: ${req.originalUrl}`, 400));
});



//global error handling middleware
app.use(globalError);

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on('unhandledRejection', (err) => {
  console.error(`unhandledRejection Error : ${err.name} | ${err.message}`);
  server.close(() => {
    console.error(`Shutting down...`);
    process.exit(1);
  })
});
