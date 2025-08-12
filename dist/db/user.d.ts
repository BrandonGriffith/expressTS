import mongoose from 'mongoose';
declare const UserModel: mongoose.Model<{
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export default UserModel;
//# sourceMappingURL=user.d.ts.map