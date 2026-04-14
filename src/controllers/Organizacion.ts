import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import OrganizacionService from '../services/Organizacion';
import ActivityService from '../services/Activity';

const createOrganizacion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedOrganizacion = await OrganizacionService.createOrganizacion(req.body);

        await ActivityService.createActivity({
            type: 'CREATE',
            entity: 'ORGANIZATION',
            entityId: savedOrganizacion._id,
            description: `Organización creada: ${savedOrganizacion.name}`
        });

        return res.status(201).json(savedOrganizacion);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readOrganizacion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organizacion = await OrganizacionService.getOrganizacion(req.params.organizacionId);
        return organizacion ? res.status(200).json(organizacion) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organizaciones = await OrganizacionService.getAllOrganizaciones();
        return res.status(200).json(organizaciones);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updateOrganizacion = async (req: Request, res: Response, next: NextFunction) => {
    const organizacionId = req.params.organizacionId;

    try {
        const organizacion = await OrganizacionService.updateOrganizacion(organizacionId, req.body);

        if (!organizacion) {
            return res.status(404).json({ message: 'not found' });
        }

        await ActivityService.createActivity({
            type: 'UPDATE',
            entity: 'ORGANIZATION',
            entityId: organizacion._id,
            description: `Organización actualizada: ${organizacion.name}`
        });

        return res.status(200).json(organizacion);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const deleteOrganizacion = async (req: Request, res: Response, next: NextFunction) => {
    const organizacionId = req.params.organizacionId;

    try {
        const organizacion = await OrganizacionService.deleteOrganizacion(organizacionId);

        if (!organizacion) {
            return res.status(404).json({ message: 'not found' });
        }

        await ActivityService.createActivity({
            type: 'DELETE',
            entity: 'ORGANIZATION',
            entityId: organizacionId,
            description: `Organización eliminada: ${organizacion.name}`
        });

        return res.status(201).json(organizacion);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const getUsuariosByOrganizacionId = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organizacion = await OrganizacionService.getUsuariosOrganizacion(req.params.organizacionId);
        return organizacion ? res.status(200).json(organizacion) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export default {
    createOrganizacion,
    readOrganizacion,
    readAll,
    updateOrganizacion,
    deleteOrganizacion,
    getUsuariosByOrganizacionId
};