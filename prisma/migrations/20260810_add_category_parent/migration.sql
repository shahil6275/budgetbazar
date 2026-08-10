-- Add parentId column to Category and FK constraint
ALTER TABLE "Category" ADD COLUMN IF NOT EXISTS "parentId" TEXT;
ALTER TABLE "Category" ADD CONSTRAINT IF NOT EXISTS "Category_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Category"("id") ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS "Category_parentId_idx" ON "Category"("parentId");
