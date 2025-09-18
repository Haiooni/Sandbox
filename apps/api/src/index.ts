import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (_req, res) => {
  res.send('PCPartPicker API');
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
