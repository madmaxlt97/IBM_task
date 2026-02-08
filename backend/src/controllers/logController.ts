import { Request, Response } from "express";
import { log } from "node:console";

interface LogRequestBody {
  city: string;
}

export const LogCitySelection = (
  req: Request<{}, {}, LogRequestBody>,
  res: Response,
) => {
  const { city } = req.body || {};

  const timeStamp = new Date().toISOString();
  console.log(`[${timeStamp} Selected city: ${city}]`);
  res.json({ status: "OK" });

  console.log("BODY:", req.body);
};
