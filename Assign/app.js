const express = require('express');
const app = express();
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

//mongodb database connection
const dbURI = 'mongodb+srv://newuser:test1234@atlascluster.0ys9nw4.mongodb.net/?retryWrites=true&w=majority';
const morgan = require('morgan');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

// Swagger documentation
const swaggerOptions = {
    swaggerDefinition: {
        info: {
            title: 'Shows API',
            description: 'Shows API Information',
            contact: {
                name: 'Shows API'
            },  
            servers: ["http://localhost:80"]
        }
    },
    apis: ['./api/routes/shows.js']
};
const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));



// Routes which should handle requests
const showRoutes = require('./api/routes/shows');

// Connects to MongoDB database using mongoose
mongoose.connect(dbURI, {useNewUrlParser: true, useUnifiedTopology: true})
    .then((result) => console.log('connected to db'))
    .catch((err) => console.log(err));

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());


// Route which  handles requests
app.use('/shows/', showRoutes);

// Error handling
app.use((req, res, next) => {
    const error = new Error('Not found');
    error.status = 404;
    next(error);
});
// Error handling
app.use((error, req, res, next) => {
    res.status(error.status || 500);
    res.json({
        error: {
            message: error.message
        }
    });
});

module.exports = app;

//     const id = req.params.showID;