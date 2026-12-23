# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **The `importer-prepare` oneshot and the `importer` daemon must share one
  subcontainer.** The oneshot edits files in the rootfs — the php-fpm pool and the nginx
  template — so a separate subcontainer would leave the daemon an unedited copy.
- **`config:clear` before `system:create-first-user` is load-bearing.** That command
  refuses to run outside `APP_ENV=testing`, and Firefly III resolves `app.env` from the
  config cache its entrypoint writes, so the override does nothing until the cache is gone.
