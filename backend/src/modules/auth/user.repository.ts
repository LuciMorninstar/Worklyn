import { prisma } from "../../lib/prisma";

const omit = { password: true } as const;
// as const makes it readonly value.
export const userRepository = {
  findById: (id: string) => prisma.user.findUnique({ where: { id }, omit }),
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  create: (data: { name: string; email: string; password: string }) =>
    prisma.user.create({
      data,
      omit,
    }),
};
