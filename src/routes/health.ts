import { Router, Request, Response } from 'express'; 
import pool from '../config/database'; 
 
const router = Router();
/** 
 * GET /health 
 * Verifica el estado del servidor y la conexión a la base de datos. 
 * Útil para saber si la app está corriendo correctamente. 
 */ 
router.get('/', async (req: Request, res: Response) => { 
try { 
 // Ejecutar una consulta simple para verificar la BD 
    const result = await pool.query('SELECT NOW() as timestamp, version() as pg_version'); 
 
 // Si llegamos aquí, la BD está conectada 
    res.json({ 
      status: 'ok', 
      message: 'TaskFlow API funcionando correctamente',         
      database: { 
            status: 'connected', 
            queryTimestamp: result.rows[0].timestamp, 
         }, 
         environment: process.env.NODE_ENV || 'development',
      }); 
   }  catch (error) { 
   // Si hay error, la BD no está disponible 
      res.status(500).json({ 
         status: 'error', 
         message: 'Error al conectar con la base de datos',  
         database: { 
            status: 'disconnected',    
         }, 
      }); 
   } 
}); 
 
export default router;