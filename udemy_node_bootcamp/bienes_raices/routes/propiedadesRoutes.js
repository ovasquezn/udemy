import express from 'express';
import { adminPropiedades, crearPropiedad} from '../controllers/propiedadesController.js';

const router = express.Router();

router.get('/mis-propiedades', adminPropiedades);
router.get('/crear-propiedad', crearPropiedad);

export default router;