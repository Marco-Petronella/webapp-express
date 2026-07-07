const express = require('express');
const app = express();
const cors = require('cors');
const port = 3000;
const moviesRouter = require('./routers/moviesRouter');
const { routeCheck } = require('./middleware/routeCheck');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/v1/movies', moviesRouter);

app.use(routeCheck);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});