# PostgreSQL Migration Guide for PromptCV

## Prerequisites

1. **Install PostgreSQL**:
   - Download from: https://www.postgresql.org/download/
   - Or use Docker: `docker run --name promptcv-postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres`

2. **Install Python Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## Migration Steps

### 1. Install PostgreSQL (if not already installed)

**Windows:**
```bash
# Download and install from postgresql.org
# Or use Chocolatey
choco install postgresql
```

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Docker (Recommended for development):**
```bash
docker run --name promptcv-postgres \
  -e POSTGRES_DB=promptcv_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  -d postgres:15
```

### 2. Configure Environment Variables

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` file with your PostgreSQL credentials:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/promptcv_db
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=promptcv_db
```

### 3. Run PostgreSQL Setup Script

```bash
python setup_postgresql.py
```

This script will:
- Create the database if it doesn't exist
- Create all necessary tables
- Insert default admin and user accounts

### 4. Verify Migration

Start the FastAPI application:
```bash
uvicorn app.main:app --reload
```

Test login with default accounts:
- Admin: `admin@promptcv.in` / `Admin@1234`
- User: `user@promptcv.in` / `User@1234`

## Database Schema

The PostgreSQL database includes these tables:
- `users` - User accounts and authentication
- `resumes` - Resume data and metadata
- `payments` - Payment transactions
- `templates` - Resume templates

## Backup and Restore

### Backup
```bash
pg_dump -h localhost -U postgres promptcv_db > backup.sql
```

### Restore
```bash
psql -h localhost -U postgres -d promptcv_db < backup.sql
```

## Troubleshooting

### Connection Issues
1. Check PostgreSQL is running: `pg_isready`
2. Verify credentials in `.env` file
3. Check firewall settings
4. Ensure PostgreSQL is listening on correct port

### Permission Issues
```sql
-- Connect as superuser and grant permissions
GRANT ALL PRIVILEGES ON DATABASE promptcv_db TO postgres;
```

### Reset Database
```bash
python setup_postgresql.py
```

## Production Considerations

1. **Security**: Use strong passwords and restricted user permissions
2. **Performance**: Configure PostgreSQL settings for your workload
3. **Backups**: Set up automated backups
4. **Monitoring**: Monitor database performance and connections
5. **SSL**: Enable SSL connections for production

## Environment Variables for Production

```env
DATABASE_URL=postgresql://user:password@host:port/database
SECRET_KEY=your-production-secret-key
OPENAI_API_KEY=your-openai-api-key
```
