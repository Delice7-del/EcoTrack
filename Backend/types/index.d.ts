// src/types/express.d.ts
import { Document } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user?: Document & { isAdmin?: boolean; [key: string]: any }; 
    }
  }
}
