/** Normalize Prisma Json image fields to string[]. */
export function asStringArray(value: unknown): string[] {
  if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
    return value as string[];
  }
  return [];
}
