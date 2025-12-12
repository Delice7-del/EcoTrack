import { Request, Response, NextFunction } from "express";


export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
  const user: any = req.user;
  if (!user) return res.status(401).json({ message: "Not authorized" });

  if (user.isAdmin) {
    return next();
  }

  return res.status(403).json({ message: "Admin access required" });
};
