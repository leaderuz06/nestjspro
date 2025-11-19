import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";


export type UserDocument = HydratedDocument<User>;

export enum UserRole{
    USER = 'USER',
    ADMIN = 'ADMIN',
}

@Schema({timestamps: true})
export class User{
    @Prop({required: true, select: false})
    password: string;
    @Prop({required: true})
    name: string;
    @Prop({required: true, unique: true})
    email: string
    @Prop({ select: false }) 
    refreshToken: string;
    @Prop({type: String, enum: UserRole, default: UserRole.USER})
    role: UserRole;

}

export const UserSchema = SchemaFactory.createForClass(User);