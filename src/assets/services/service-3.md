# Cry

## Classification

- **Category:** Crypto
- **Transport:** TCP
- **Service port:** **17171** (published on the team host; internal helper traffic stays on the isolated compose network)
- **Connection:** **nc teamip 17171**

## Scenario

Your team is issued access to **Cry v0.0.1**, a compact **encryption-as-a-service** appliance used to onboard users, authenticate sessions, and perform **encrypt** and **decrypt** operations on **hex-encoded** payloads. Accounts carry a registered **secret** shown after a successful login; ciphertext is produced for arbitrary usernames when requested from the menu.

Treat all behaviour of this appliance as **operational data**. Do not discuss internals, traffic captures, or checker output outside your authorized team channel.

## Secrecy and conduct

- This material is **restricted**. Do not post descriptions, packet dumps, exploits, or checker logs to public forums, write-up sites, or shared repositories until your organizers say otherwise.
- Assume every session may be monitored for compliance. **Do not leak flags, credentials, or teammate identities.**

## Checker metadata (for organizers / jury)

| Field | Value |
|--------|--------|
| **`attack_data`** | **true** |
| **Vulnerability slots (`vulns`)** | **1** |

---

*This document describes only the fictional scenario and public-facing parameters. It intentionally omits implementation and exploitation detail.*
