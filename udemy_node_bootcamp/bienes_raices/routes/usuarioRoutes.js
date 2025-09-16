import express from 'express';
import { formularioLogin, autenticar,formularioRegistro, registrar, formularioRecuperacionPass, confirmarToken, recuperarPassword, verificarToken, nuevoPassword} from '../controllers/usuarioController.js'

const router = express.Router();

router.get('/login', formularioLogin);
router.post('/login', autenticar);

router.get('/registro', formularioRegistro);
router.post('/registro', registrar);

router.get('/confirmar/:token', confirmarToken);

router.get('/recuperar-password', formularioRecuperacionPass);
router.post('/recuperar-password', recuperarPassword);

router.get('/recuperar-password/:token', verificarToken);
router.post('/recuperar-password/:token', nuevoPassword);

export default router;