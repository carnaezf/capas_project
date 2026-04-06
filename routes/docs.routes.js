import { Router } from 'express';
import { getClaseDoc } from '../controllers/docs.controller.js';


const router = Router();

// GET /docs/clase
router.get('/clase', getClaseDoc);

export default router;
