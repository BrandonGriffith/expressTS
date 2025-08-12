import User from '../db/user.js';
interface Authentication {
    salt: string;
    password: string;
    sessionToken?: string;
}
interface User {
    username: string;
    email: string;
    authentication: Authentication;
}
export declare const getUsers: () => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
})[]>;
export declare const getUserByEmail: (email: string) => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const getUserBySessionToken: (sessionToken: string) => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const getUserById: (id: string) => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const createUser: (data: User) => Promise<import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare const deleteUserById: (id: string) => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const updateUserById: (id: string, data: Partial<{
    username: string;
    email: string;
    password: string;
}>) => Promise<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    username: string;
    email: string;
    authentication?: {
        password: string;
        salt: string;
        sessionToken: string;
    } | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export {};
//# sourceMappingURL=userController.d.ts.map