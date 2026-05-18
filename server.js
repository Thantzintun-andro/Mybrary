if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const express = require('express');
const app = express();
const expressLayouts = require('express-ejs-layouts');

const indexRouter = require("./routes/index");
const authorRouter = require("./routes/authors");

// View engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.set('layout', 'layouts/layout');

app.use(expressLayouts);
app.use(express.static('public'));

// Body parser (ONLY THIS)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB
const mongoose = require("mongoose");

mongoose.connect(process.env.DATABASE_URL)
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

const db = mongoose.connection;

db.on('error', err => console.error(err));
db.once('open', () => console.log("DB connection open"));

// Routes
app.use('/', indexRouter);
app.use('/authors', authorRouter);

// Server
app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});