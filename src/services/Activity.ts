import mongoose from 'mongoose';
import Activity, { IActivity, IActivityModel } from '../models/activity';

const createActivity = async (data: Partial<IActivity>): Promise<IActivityModel> => {
    const activity = new Activity({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });

    return await activity.save();
};

const getActivity = async (activityId: string): Promise<IActivityModel | null> => {
    return await Activity.findById(activityId);
};

const getAllActivities = async (): Promise<IActivityModel[]> => {
    return await Activity.find().sort({ createdAt: -1 });
};

const updateActivity = async (activityId: string, data: Partial<IActivity>): Promise<IActivityModel | null> => {
    const activity = await Activity.findById(activityId);

    if (activity) {
        activity.set(data);
        return await activity.save();
    }

    return null;
};

const deleteActivity = async (activityId: string): Promise<IActivityModel | null> => {
    return await Activity.findByIdAndDelete(activityId);
};

export default {
    createActivity,
    getActivity,
    getAllActivities,
    updateActivity,
    deleteActivity
};