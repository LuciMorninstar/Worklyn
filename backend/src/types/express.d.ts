import { Role, UserStatus } from "../../generated/prisma/enums";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string;
        email: string | null; // \null added because the prisma schema for email is optional.
        role: Role;
        profileImage: string | null;
        title: string | null;
        phoneNumber: string | null;
        coverImage: string | null;
        address: string | null;
        bio: string | null;
        status: UserStatus;
      };
    }
  }
}

export {};
//This declares throughout the application the nameSpace Express that consists of Request and Response in it. The interface Request to add the user field with id,name,email,and role to it.
//Initially the Express interface Request is like
// interface Request{
//     body:any,
//     query:any,
//     params:any
//     //now it adds
//     user?:{
//         id:string,
//         name:string, to it
//     }
// }
