import { string, z } from "zod";

const verificationCodeSchema = z.coerce
  .number()
  .int({ message: "code must be an integer" })
  .min(100000, { message: "Invalid code" })
  .max(999999, { message: "Invalid code" });

export default verificationCodeSchema;
