# Security Policy — NexForge IA
**Nexora Labs LLC · Version 1.0 · 2026**

---

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅ Active support |
| < 1.0   | ❌ No support |

---

## Reporting a Vulnerability

If you discover a security vulnerability in NexForge IA, please report it
responsibly. **Do NOT open a public GitHub issue for security vulnerabilities.**

**Contact:** security@nexoralabs.dev

Include in your report:
- Description of the vulnerability
- Steps to reproduce
- Potential impact assessment
- Suggested fix (if available)

We commit to acknowledging reports within **72 hours** and providing a
resolution timeline within **14 days** for critical issues.

---

## Security Architecture

NexForge IA is designed with security-first principles:

- **100% offline AI** — No data leaves your machine by default
- **No cloud dependency** — All inference runs locally via Ollama
- **CORS protection** — API restricted to configured frontend origin
- **File type validation** — Upload endpoint validates MIME types
- **No hardcoded secrets** — All sensitive config via environment variables
- **Local storage only** — ChromaDB and uploads remain on your filesystem

---

## Responsible Disclosure

We follow coordinated disclosure. After a fix is released, we will publicly
acknowledge security researchers who responsibly reported vulnerabilities
(with their permission).
