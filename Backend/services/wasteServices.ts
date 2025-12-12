import Waste, { IWaste } from "../models/Waste";

export const getWasteRecords = async (userId: string) => {
  return Waste.find({ user: userId });
};

export const createWasteRecord = async (data: Partial<IWaste>) => {
  return Waste.create(data);
};
