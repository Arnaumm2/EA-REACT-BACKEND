import { Request, Response, NextFunction } from 'express';
import ActivityService from '../services/Activity';

const createActivity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedActivity = await ActivityService.createActivity(req.body);
        return res.status(201).json(savedActivity);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readActivity = async (req: Request, res: Response, next: NextFunction) => {
    const activityId = req.params.activityId;

    try {
        const activity = await ActivityService.getActivity(activityId);
        return activity
            ? res.status(200).json(activity)
            : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const activities = await ActivityService.getAllActivities();
        return res.status(200).json(activities);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updateActivity = async (req: Request, res: Response, next: NextFunction) => {
    const activityId = req.params.activityId;

    try {
        const updatedActivity = await ActivityService.updateActivity(activityId, req.body);

        return updatedActivity
            ? res.status(201).json(updatedActivity)
            : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const deleteActivity = async (req: Request, res: Response, next: NextFunction) => {
    const activityId = req.params.activityId;

    try {
        const activity = await ActivityService.deleteActivity(activityId);

        return activity
            ? res.status(201).json(activity)
            : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export default {
    createActivity,
    readActivity,
    readAll,
    updateActivity,
    deleteActivity
};