import { z } from 'zod';

export const searchFormSchema = z.object({
  query: z
    .string()
    .transform((val: string) => val.trim())
    .refine((val: string) => val.length === 0 || val.length >= 2, {
      message: 'Ingresá al menos 2 caracteres para filtrar (o dejá el campo vacío para ver todas).',
    }),
  currency: z.enum(['usd', 'ars', 'eur'], {
    message: 'Seleccioná una moneda válida (USD, ARS o EUR).',
  }),
});

export type SearchFormValues = z.infer<typeof searchFormSchema>;