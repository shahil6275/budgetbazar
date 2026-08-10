-- Add ProductReview and NewsletterSubscription tables
CREATE TABLE IF NOT EXISTS "ProductReview" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "rating" INTEGER NOT NULL,
  "comment" TEXT,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT now()
);
ALTER TABLE "ProductReview" ADD CONSTRAINT IF NOT EXISTS "ProductReview_user_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE;
ALTER TABLE "ProductReview" ADD CONSTRAINT IF NOT EXISTS "ProductReview_product_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE;

CREATE TABLE IF NOT EXISTS "NewsletterSubscription" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" TEXT UNIQUE NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT now()
);
