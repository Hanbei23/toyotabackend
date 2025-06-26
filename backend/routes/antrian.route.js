import { Router } from 'express';
import { tambahAntrian } from '../controller/antrian.controller.js';
import { authorize } from '../middleware/auth.middleware.js';

const antrianRouter = Router()
antrianRouter.use(authorize)

antrianRouter.post('/add', tambahAntrian);

export default antrianRouter;
