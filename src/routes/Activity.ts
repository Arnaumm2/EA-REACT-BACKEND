import express from 'express';
import controller from '../controllers/Activity';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Activities
 *     description: Endpoints CRUD de actividades
 *
 * components:
 *   schemas:
 *     Activity:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789999"
 *         type:
 *           type: string
 *           example: "CREATE"
 *         entity:
 *           type: string
 *           example: "USER"
 *         entityId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         description:
 *           type: string
 *           example: "Usuario creado"
 *
 *     ActivityCreateUpdate:
 *       type: object
 *       required:
 *         - type
 *         - entity
 *         - entityId
 *         - description
 *       properties:
 *         type:
 *           type: string
 *           example: "CREATE"
 *         entity:
 *           type: string
 *           example: "USER"
 *         entityId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         description:
 *           type: string
 *           example: "Usuario creado"
 */

/**
 * @openapi
 * /activities:
 *   post:
 *     summary: Crea una actividad
 *     tags: [Activities]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ActivityCreateUpdate'
 *     responses:
 *       201:
 *         description: Creado
 *       422:
 *         description: Validación fallida (Joi)
 */
router.post('/', ValidateJoi(Schemas.activity.create), controller.createActivity);

/**
 * @openapi
 * /activities/{activityId}:
 *   get:
 *     summary: Obtiene una actividad por ID
 *     tags: [Activities]
 *     parameters:
 *       - in: path
 *         name: activityId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la actividad
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: No encontrado
 */
router.get('/:activityId', controller.readActivity);

/**
 * @openapi
 * /activities:
 *   get:
 *     summary: Lista todas las actividades
 *     tags: [Activities]
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/', controller.readAll);

/**
 * @openapi
 * /activities/{activityId}:
 *   put:
 *     summary: Actualiza una actividad por ID
 *     tags: [Activities]
 *     parameters:
 *       - in: path
 *         name: activityId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la actividad
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ActivityCreateUpdate'
 *     responses:
 *       201:
 *         description: Actualizado
 *       404:
 *         description: No encontrado
 *       422:
 *         description: Validación fallida (Joi)
 */
router.put('/:activityId', ValidateJoi(Schemas.activity.update), controller.updateActivity);

/**
 * @openapi
 * /activities/{activityId}:
 *   delete:
 *     summary: Elimina una actividad por ID
 *     tags: [Activities]
 *     parameters:
 *       - in: path
 *         name: activityId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la actividad
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: No encontrado
 */
router.delete('/:activityId', controller.deleteActivity);

export default router;