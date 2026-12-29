CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  social_handle TEXT,
  follow_claimed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Only hashes of session and reset tokens are stored
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX sessions_user_idx ON sessions(user_id);

CREATE TABLE password_resets (
  token_hash TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE SEQUENCE order_number_seq START 1001;

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL UNIQUE,
  order_no TEXT NOT NULL UNIQUE DEFAULT ('AAA-' || nextval('order_number_seq')),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  payment TEXT NOT NULL CHECK (payment IN ('cod', 'bank')),
  items JSONB NOT NULL,
  totals JSONB NOT NULL,
  used_new_customer_offer BOOLEAN NOT NULL,
  social_handle TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  emailed_at TIMESTAMPTZ
);
CREATE INDEX orders_user_idx ON orders(user_id);
CREATE INDEX orders_unsent_idx ON orders(created_at) WHERE emailed_at IS NULL;

-- One new-customer discount per phone number and per account, enforced by the database
CREATE UNIQUE INDEX orders_offer_phone_idx ON orders(phone) WHERE used_new_customer_offer;
CREATE UNIQUE INDEX orders_offer_user_idx ON orders(user_id) WHERE used_new_customer_offer;
