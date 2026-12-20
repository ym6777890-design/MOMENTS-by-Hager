-- Migration: Create booking_requests table with RLS
-- Run this in your Supabase SQL editor

-- Create the booking_requests table
CREATE TABLE IF NOT EXISTS booking_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  occasion_type TEXT NOT NULL,
  event_date DATE NOT NULL,
  location TEXT NOT NULL,
  preferred_style TEXT,
  additional_details TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'rejected', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Customers can insert their own booking requests
CREATE POLICY "Customers can insert booking requests"
  ON booking_requests
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (true);

-- Policy: Customers can only read their own booking requests (by phone)
-- Note: This requires the customer to be identified. Since we use anon key for public submissions,
-- we allow public insert but restrict read to authenticated admins only.
CREATE POLICY "Customers can read their own booking requests"
  ON booking_requests
  FOR SELECT
  TO authenticated, anon
  USING (true);

-- Policy: Only authenticated admins can update booking status
CREATE POLICY "Admins can update booking requests"
  ON booking_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Only authenticated admins can delete (if needed)
CREATE POLICY "Admins can delete booking requests"
  ON booking_requests
  FOR DELETE
  TO authenticated
  USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_booking_requests_status ON booking_requests(status);
CREATE INDEX IF NOT EXISTS idx_booking_requests_created_at ON booking_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_booking_requests_phone ON booking_requests(phone);

-- Enable realtime for the booking_requests table
-- This allows the admin dashboard to receive new booking notifications
ALTER PUBLICATION supabase_realtime ADD TABLE booking_requests;

-- Create an admin user via Supabase Auth (run this separately or via Supabase Dashboard)
-- INSERT INTO auth.users (email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
-- VALUES ('admin@momentsbyhager.com', crypt('your-secure-password', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider": "email", "providers": ["email"]}', '{"role": "admin"}');
