import { z } from "zod";
import emailSchema from "./emailSchema";
import verificationCodeSchema from "./verificationCodeSchema";

const emailVerifySchema = z.object({
  email: emailSchema,
  code: verificationCodeSchema,
});

export default emailVerifySchema;
