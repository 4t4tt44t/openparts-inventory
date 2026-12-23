# Security and privacy

Supported version: 0.1.x preview. All imported data is treated as untrusted text. The app does not request credentials, use third-party scripts, persist imported data, or call a backend. Serve on a trusted origin; other applications on the same origin and browser extensions are outside this application's security boundary. This preview has not undergone a formal penetration test.

Report security issues privately through the repository's private vulnerability reporting feature once enabled, or the maintainer's chosen private channel. Do not post sensitive content in a public issue. Include a minimal synthetic reproduction and allow the maintainer time to assess and fix the issue.

Before release: inspect tracked files, scan for keys and identifiers, confirm the distribution rights, check dependency licenses (none required at runtime), and run the test suite. Never commit real CSV data, .env files, live deployment settings or database exports. A `.gitignore` is a precaution, not proof that no secrets exist.
