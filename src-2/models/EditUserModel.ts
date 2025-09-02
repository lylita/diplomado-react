import { z } from 'zod';

export const schemaEditUser = z
  .object({
    username: z.string().min(3, 'El nombre el obligatorio'),
  })
  
export type EditUsersFormValues = z.infer<typeof schemaEditUser>;
