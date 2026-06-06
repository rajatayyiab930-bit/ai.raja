// Database configuration for RJA AI
// Supports PostgreSQL with connection pooling

const config = {
  development: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'rja_ai',
    user: process.env.DB_USER || 'rja_user',
    password: process.env.DB_PASSWORD || 'rja_password',
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },
  production: {
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 20,
  },
};

module.exports = config;
