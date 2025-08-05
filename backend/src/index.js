const express = require('express');
const path = require('path');
const morgan = require('morgan');
const itemsRouter = require('./routes/items');
const statsRouter = require('./routes/stats');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;
const {notFound} = require('./middleware/errorHandler');

app.use(cors({ origin: '*' }));
// Basic middleware
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/items', itemsRouter);
app.use('/api/stats', statsRouter);

// Not Found
app.use('*', notFound);
app.listen(port, '0.0.0.0', () => console.log('Backend running on http://localhost:' + port));
