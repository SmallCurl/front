# Warmup C2 Operator Console

## Classification

- **Category:** Web, Misconfiguration
- **Transport:** HTTP
- **Service port:** **3687** (published on the team host; internal helper services stay on the isolated compose network)
- **Connection:** **http://teamip:3687/** (browser or any HTTP client)

## Scenario

Your team is issued access to a **warmup command-and-control console**: a stripped training panel used to **register operators**, **sign in**, and work from a **per-operator file vault** behind a browser-based shell. A static **briefing block** is shown on the public registration and login pages; treat it as flavor text, not a promise of extra scoreboard-side features.

Treat everything you observe in this service as **competition traffic**. Do not assume undocumented upgrade paths or hidden tiers exist on the scoreboard host.

## Secrecy and conduct

- This material is **restricted**. Do not post descriptions, packet dumps, exploits, or checker logs to public forums, write-up sites, or shared repositories until your organizers say otherwise.
- Assume every session may be monitored for compliance. **Do not leak flags, credentials, or teammate identities.**

## Checker metadata (for organizers / jury)

| Field | Value |
|--------|--------|
| **`attack_data`** | **false** |
| **Vulnerability slots (`vulns`)** | **1** |

---

*This document describes only the fictional scenario and public-facing parameters. It intentionally omits implementation and exploitation detail.*
