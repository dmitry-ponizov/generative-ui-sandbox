import { z } from "zod";

const formFieldSchema = z.object({
  name: z.string(),
  label: z.string(),
  fieldType: z.enum(["text", "email", "number", "card", "select"]),
  placeholder: z.string().optional(),
  options: z.array(z.string()).nullish(),
});

const formSpecSchema = z.object({
  type: z.literal("form"),
  title: z.string(),
  submitLabel: z.string().default("Submit"),
  fields: z.array(formFieldSchema).min(1),
});

const tableColumnSchema = z.object({
  key: z.string(),
  header: z.string(),
});

const tableSpecSchema = z.object({
  type: z.literal("table"),
  title: z.string(),
  columns: z.array(tableColumnSchema).min(1),
  rows: z.array(z.record(z.string(), z.string())).min(1),
});

const cardSpecSchema = z.object({
  type: z.literal("card"),
  title: z.string(),
  value: z.string(),
  description: z.string().optional(),
});

export const uiSpecSchema = z.discriminatedUnion("type", [
  formSpecSchema,
  tableSpecSchema,
  cardSpecSchema,
]);

export type UISpec = z.infer<typeof uiSpecSchema>;
export type FormSpec = z.infer<typeof formSpecSchema>;
export type TableSpec = z.infer<typeof tableSpecSchema>;
export type CardSpec = z.infer<typeof cardSpecSchema>;
