import mongoose, { Document, Schema } from 'mongoose';

export interface IActivity {
    type: 'CREATE' | 'UPDATE' | 'DELETE';
    entity: 'USER' | 'ORGANIZATION';
    entityId: mongoose.Types.ObjectId | string;
    description: string;
}

export interface IActivityModel extends IActivity, Document {}

const ActivitySchema: Schema = new Schema(
    {
        type: { type: String, required: true },
        entity: { type: String, required: true },
        entityId: { type: Schema.Types.ObjectId, required: true },
        description: { type: String, required: true }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model<IActivityModel>('Activity', ActivitySchema);