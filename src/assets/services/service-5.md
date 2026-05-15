# Postcard

## Classification

- **Category:** Web
- **Transport:** HTTP
- **Service ports:** **30456** (static web UI), **30457** (JSON API on the team host; database and internal compose traffic stay on the isolated compose network)
- **Connection:** **http://teamip:30456/** (browser) and **http://teamip:30457/** (HTTP API client; API routes are under **`/api/…`**)

## Scenario

Your team is given access to a **digital postcard desk**: a small web property where visitors **register**, **sign in**, browse the **postcard wall**, open individual cards, and use the composer to send illustrated notes. Sessions are tracked with standard browser cookies; the server exposes a straightforward JSON surface for the same flows the UI uses.

Treat everything you observe in this stack as **competition traffic**. Do not assume undocumented product tiers, partner integrations, or non-public endpoints exist on the scoreboard host.

## Secrecy and conduct

- This material is **restricted**. Do not post descriptions, packet dumps, exploits, or checker logs to public forums, write-up sites, or shared repositories until your organizers say otherwise.
- Assume every session may be monitored for compliance. **Do not leak flags, credentials, or teammate identities.**

## Checker metadata (for organizers / jury)

| Field | Value |
|--------|--------|
| **`attack_data`** | **true** |
| **Vulnerability slots (`vulns`)** | **4** |

---

*This document describes only the fictional scenario and public-facing parameters. It intentionally omits implementation and exploitation detail.*
