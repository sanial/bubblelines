# Security Policy

## Reporting Security Issues

If you discover a security vulnerability, please email [your-email@example.com] instead of using the issue tracker.

## Security Best Practices

### API Keys and Credentials

⚠️ **CRITICAL**: Never commit API keys or credentials to version control.

1. **Environment Variables**
   - All API keys must be stored in `.env` files
   - The `.env` file is excluded from git via `.gitignore`
   - Use `.env.example` as a template (without real credentials)

2. **Frontend (Vite)**
   - Use `VITE_` prefix for environment variables
   - Example: `VITE_POLYGON_API_KEY`
   - Access via `import.meta.env.VITE_POLYGON_API_KEY`

3. **Backend (Node.js)**
   - Use `process.env` to access environment variables
   - Example: `process.env.POLYGON_API_KEY`
   - Consider using `dotenv` package for local development

4. **Backend (Python)**
   - Use `os.getenv()` to access environment variables
   - Example: `os.getenv('POLYGON_API_KEY')`
   - Consider using `python-dotenv` package

### What to Do If Credentials Are Exposed

If you accidentally commit credentials:

1. **Immediately rotate the exposed credentials**
   - Generate new API keys from Polygon.io dashboard
   - Update AWS credentials if exposed
   - Update all `.env` files with new credentials

2. **Remove from git history**
   ```bash
   # Use git filter-branch or BFG Repo-Cleaner
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env" \
     --prune-empty --tag-name-filter cat -- --all
   ```

3. **Force push to remote**
   ```bash
   git push origin --force --all
   ```

4. **Notify team members** to pull the cleaned repository

### Secure Development Practices

1. **Code Review**
   - Always review code for hardcoded credentials before committing
   - Use pre-commit hooks to scan for secrets

2. **Access Control**
   - Limit API key permissions to minimum required
   - Use separate keys for development and production
   - Rotate keys regularly

3. **HTTPS Only**
   - Always use HTTPS for API requests
   - Use WSS (WebSocket Secure) for WebSocket connections

4. **Input Validation**
   - Validate all user inputs
   - Sanitize data before displaying
   - Use parameterized queries for database operations

5. **Dependencies**
   - Regularly update dependencies
   - Run `npm audit` to check for vulnerabilities
   - Use `pip-audit` for Python dependencies

### Environment-Specific Configuration

#### Development
- Use delayed data feeds (free tier)
- Use test API keys when available
- Enable verbose logging

#### Production
- Use real-time data feeds (paid tier)
- Use production API keys with appropriate rate limits
- Disable verbose logging
- Enable error tracking (e.g., Sentry)

### Checklist Before Deployment

- [ ] All API keys are in environment variables
- [ ] `.env` file is in `.gitignore`
- [ ] No hardcoded credentials in code
- [ ] Dependencies are up to date
- [ ] Security audit completed (`npm audit`, `pip-audit`)
- [ ] HTTPS/WSS enabled for all connections
- [ ] Error messages don't expose sensitive information
- [ ] Rate limiting implemented
- [ ] CORS properly configured

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.0.x   | :white_check_mark: |

## Known Security Considerations

1. **API Rate Limits**: Polygon.io has rate limits. Implement proper rate limiting and caching.
2. **WebSocket Connections**: Ensure proper authentication and connection management.
3. **CORS**: Configure CORS appropriately for your deployment environment.

## Additional Resources

- [Polygon.io Security Best Practices](https://polygon.io/docs/getting-started)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)