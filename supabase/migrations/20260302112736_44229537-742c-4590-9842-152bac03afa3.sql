
-- Create a public view excluding sensitive business data
CREATE VIEW public.products_public AS
SELECT 
  id, name, description, price, category,
  stock_quantity, image_url, scent, intensity,
  sizes, is_active, featured, sku, created_at, updated_at
FROM public.products
WHERE is_active = true;

-- Grant access to the view for anon and authenticated roles
GRANT SELECT ON public.products_public TO anon, authenticated;
