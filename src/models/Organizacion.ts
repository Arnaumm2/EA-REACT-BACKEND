import mongoose, { Document, Schema, Types } from 'mongoose';
import { IUsuario } from './Usuario';

export interface IOrganizacion {
    name: string;
    usuarios: Types.ObjectId[];
}

export interface IOrganizacionModel extends IOrganizacion, Document {}

const OrganizacionSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        usuarios: [{ type: Schema.Types.ObjectId, ref: 'c' }]
    },
    {
        versionKey: false
    }
);

export default mongoose.model<IOrganizacionModel>('Organizacion', OrganizacionSchema);
