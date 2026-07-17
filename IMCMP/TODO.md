# TODO

## Auth + role-safe dedicated login pages
- [ ] Add dedicated frontend login pages for intern/mentor/admin using fixed demo users from backend seed
- [ ] Update routing so visiting `/login/intern`, `/login/mentor`, `/login/admin` shows the correct fixed-login flow
- [ ] Make `Sidebar` role toggle read-only or remove it so views follow the authenticated JWT role only
- [x] Ensure UI follows authenticated JWT role only (removed manual role override)
- [ ] Ensure restricted nav items are inaccessible/redirected based on authenticated role
- [ ] Test with fixed credentials for all three logins


