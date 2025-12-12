import Activity, { IActivity } from "../models/Activity";

export const getActivities = async (userId: string) => {
  return Activity.find({ user: userId });
};

export const createActivity = async (data: Partial<IActivity>) => {
  return Activity.create(data);
};
