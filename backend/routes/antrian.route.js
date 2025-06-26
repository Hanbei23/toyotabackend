import { Router } from 'express';
import { tambahAntrian, editAntrian, getAntrianByNomor} from '../controller/antrian.controller.js';
import { authorize } from '../middleware/auth.middleware.js';

const antrianRouter = Router()
antrianRouter.use(authorize)

antrianRouter.post('/add', tambahAntrian);
antrianRouter.put('/edit/:id', editAntrian);
antrianRouter.get('/nomor/:nomorAntrian', getAntrianByNomor);

export default antrianRouter;
