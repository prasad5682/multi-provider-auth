-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Insert Admin User
INSERT INTO "User" (id, name, email, password_hash, role)
VALUES (
    gen_random_uuid(),
    'Admin User',
    'admin@example.com',
    '$2b$10$eImiTXuWVxfM37uY4JANjQe0H8Fv8Y1G8yK6Ff8H2E2C0uGAIvC6W',
    'admin'
);

-- Insert Regular User
INSERT INTO "User" (id, name, email, password_hash, role)
VALUES (
    gen_random_uuid(),
    'Regular User',
    'user@example.com',
    '$2b$10$eImiTXuWVxfM37uY4JANjQe0H8Fv8Y1G8yK6Ff8H2E2C0uGAIvC6W',
    'user'
);