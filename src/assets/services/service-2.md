# Bayblade Stadium Trial Kit

## Classification

- **Category:** Binary / memory corruption
- **Transport:** TCP
- **Service port:** **44445** (published on the team host)
- **Connection:** **nc teamip 44445**

## Scenario

Your team has access to a **stadium trial kit**: a limited demo used to register up to five beys in numbered slots, **inspect** and **tune** their stats, run a scripted **blade clash** sequence, and use a **spectator log** so the crowd can leave notes and continue threads with a issued **spectator session id**. The vendor ships the kit as a time-boxed trial (matches auto-stop when the trial timer fires).

Treat everything you observe in this service as **competition traffic**. Do not assume the fictional “Pro Deck” upgrade path exists on the scoreboard host.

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
