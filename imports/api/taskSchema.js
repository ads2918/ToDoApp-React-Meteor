import { z } from "zod";

export const taskSchema = z.object({
    task: z.string().min(1,"Task is required"),
    date: z.string().min(1,"Date is required")
})