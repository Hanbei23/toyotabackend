import express from 'express';
import cors from 'cors';
import { PORT } from './config/env.js';
import connectToDatabase from './database/mongodb.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send('Welcome to the Toyota API');
  });

  app.use(cors({
    credentials: true,
    origin: '', 
 })); 
  
  app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${ PORT }`);
    await connectToDatabase();
  });
  
  export default app;
