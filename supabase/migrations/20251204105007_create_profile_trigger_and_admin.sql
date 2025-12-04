/*
  # Auto-create profiles and assign admin role

  1. Changes
    - Create function to automatically create profile on user signup
    - Automatically assign admin role to tnspidyspidy0@gmail.com
    - Create trigger to call function on auth.users insert

  2. Security
    - Function ensures profile is created for every new user
    - Admin role automatically assigned to specified email
*/

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, created_at, last_login)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    CASE 
      WHEN NEW.email = 'tnspidyspidy0@gmail.com' THEN 'admin'
      ELSE 'user'
    END,
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- If admin user already exists, update their role
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'tnspidyspidy0@gmail.com';