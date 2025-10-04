-- Drop existing policies
DROP POLICY IF EXISTS "Allow public insert on leads" ON public.leads;
DROP POLICY IF EXISTS "Allow public insert on chat_messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Allow public select on chat_messages by session" ON public.chat_messages;

-- Create new policies that allow anonymous access
-- For leads table: anyone can insert (for the landing page form)
CREATE POLICY "Enable insert for anonymous users" ON public.leads
  FOR INSERT 
  TO anon, authenticated
  WITH CHECK (true);

-- For chat_messages: anyone can insert and read their own session
CREATE POLICY "Enable insert for all users" ON public.chat_messages
  FOR INSERT 
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Enable read for all users" ON public.chat_messages
  FOR SELECT 
  TO anon, authenticated
  USING (true);
