# TenCert Certificates Database

Public certificate registry data repository for **Tentacles** (`https://certificates.tentaclespvtltd.com`).

## Folder Structure

- `templates/<template-id>/template.html` & `meta.json` — HTML/CSS certificate templates with `{{placeholders}}` and `{{qr}}`.
- `programs/<program-id>/program.json` — Program metadata.
- `programs/<program-id>/<cert-id>.txt` — Certificate JSON records (draft, signed, or revoked).
- `signed-index.json` — Public index of signed certificates only (auto-updated on commit and via GitHub Actions).
