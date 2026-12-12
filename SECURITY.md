# Security Policy

This repository is a reading list and question bank. It does not ship executable
services, but it links to third-party code and includes small helper scripts.

## Reporting a vulnerability

If you find a security issue in the scripts or the GitHub Pages site, please
email `1392452425a@gmail.com` instead of opening a public issue. Include:

- affected file or URL
- reproduction steps
- impact assessment

You can expect an acknowledgement within 72 hours.

## Scope

- `scripts/*.py`
- `site/*`
- GitHub Actions workflows

Third-party projects listed in `data/repos.json` are out of scope; report issues
to their own maintainers.

## Safety note

Prompt-injection, tool misuse, and data-exfiltration examples in the interview
material are for defensive education only. Do not use them against systems you
do not own or have permission to test.
