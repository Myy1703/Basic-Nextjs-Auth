-- ============================================
-- Seed: Default Users
-- Description: Creates initial admin and regular user accounts
-- ============================================
-- NOTE: These are development/demo credentials.
-- Change passwords before deploying to production!

-- 1. Seed admin user
-- Email: admin@example.com | Password: admin123
INSERT INTO users (name, email, password, role)
VALUES (
  'Admin User',
  'admin@example.com',
  '$2b$10$vpSTWCsGgRWodGIM6tcLw.Yx.5I7Rwri/cxeQBCrxlXjU2HLX4H7G',
  'admin'
) ON CONFLICT (email) DO NOTHING;

-- 2. Seed regular user
-- Email: user@example.com | Password: user123
INSERT INTO users (name, email, password, role)
VALUES (
  'John Doe',
  'user@example.com',
  '$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW',
  'user'
) ON CONFLICT (email) DO NOTHING;

-- 3. Seed additional demo users
-- Email: jane@example.com | Password: user123
INSERT INTO users (name, email, password, role)
VALUES (
  'Jane Smith',
  'jane@example.com',
  '$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW',
  'user'
) ON CONFLICT (email) DO NOTHING;

-- Email: bob@example.com | Password: user123
INSERT INTO users (name, email, password, role)
VALUES (
  'Bob Wilson',
  'bob@example.com',
  '$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW',
  'user'
) ON CONFLICT (email) DO NOTHING;
