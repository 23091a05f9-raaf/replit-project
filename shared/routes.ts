import { z } from 'zod';
import { insertBikeSchema, bikes } from './schema';

export const api = {
  bikes: {
    list: {
      method: 'GET' as const,
      path: '/api/bikes' as const,
      responses: {
        200: z.array(z.custom<typeof bikes.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/bikes/:id' as const,
      responses: {
        200: z.custom<typeof bikes.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
};
