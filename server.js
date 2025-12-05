import express from 'express';
import cors from 'cors';
import {connectDB} from './db.js';
import detailsRoute from './routes/detailsRoute.js';

const app = express();
app.use(cors())
const PORT = process.env.PORT || 4017;
app.use(express.json());


app.use('/api/details', detailsRoute);


app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port http://localhost:${PORT}`);
});
// udaykiranraga
// W3mDthMMxd5EQkER