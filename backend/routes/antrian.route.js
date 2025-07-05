import { Router } from 'express';
import { tambahAntrian, editAntrian, getAntrianByNomor, getAntrianHariIni} from '../controller/antrian.controller.js';
import { authorize } from '../middleware/auth.middleware.js';

const antrianRouter = Router()

antrianRouter.post('/add', authorize, tambahAntrian);
antrianRouter.put('/edit/:id', authorize, editAntrian);
antrianRouter.get('/nomor/:nomorAntrian', getAntrianByNomor);
antrianRouter.get('/now', authorize, getAntrianHariIni);

export default antrianRouter;
