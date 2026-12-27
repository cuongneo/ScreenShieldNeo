# Security Policy

## Reporting a Vulnerability
If you discover a privacy leak, bypass, or security issue in **ScreenShield Neo**, please report it responsibly:

- Email: `contact@cuongthethoi.com`
- GitHub Issues (non-sensitive bugs only): https://github.com/cuongneo/ScreenShieldNeo/issues

## Security Model
- **100% Local-First / Zero Network:** The extension makes zero HTTP/WebSocket calls.
- **No `innerHTML`:** Auto-blur uses safe `TreeWalker` + CSS classes / `createTextNode()` only.
- **Cryptographic Offline Licensing:** Pro license keys (`SSN1-...`) are verified strictly client-side with WebCrypto `ECDSA P-256`. Only the public key is embedded in the extension.
- **Release Integrity:** Always verify the SHA-256 checksum listed on each GitHub Release before installing unpacked ZIPs.
