import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tasksRouter from './routes/tasks.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/tasks', tasksRouter);

app.get('/', (req, res) => res.send('Mini Task Manager API is running'));

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
