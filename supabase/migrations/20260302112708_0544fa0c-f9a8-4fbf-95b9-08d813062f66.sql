
-- Drop existing restrictive policies on customers
DROP POLICY IF EXISTS "Staff can manage customers" ON public.customers;
DROP POLICY IF EXISTS "Staff can view customers" ON public.customers;

-- Create proper permissive policies that only allow staff access
CREATE POLICY "Staff can manage customers"
ON public.customers
FOR ALL
TO authenticated
USING (public.is_staff(auth.uid()))
WITH CHECK (public.is_staff(auth.uid()));
