# Little Green Men

## Classification

- **Category:** Network, Owasp 10 Vuln
- **Transport:** TCP
- **Service port:** **38471** (published on the team host; internal helper traffic stays on the isolated compose network)
- **Connection:** **nc teamip 38471** 

## Scenario

Your team has been cleared for **Project Little Green Men**, a closed evaluation of a field uplink stack used to register operatives, file short “sighting” reports, query the catalog, and hand off selected concepts to an **orbital relay** for compile and materialize operations. The ground segment exposes a simple menu-driven interface; the relay is reachable only from the ground service, not from the public scoreboard network.

Treat all behaviour of this stack as **operational data**. Do not discuss internals, traffic captures, or checker output outside your authorized team channel.

## Secrecy and conduct

- This material is **restricted**. Do not post descriptions, packet dumps, exploits, or checker logs to public forums, write-up sites, or shared repositories until your organizers say otherwise.
- Assume every session may be monitored for compliance. **Do not leak flags, credentials, or teammate identities.**

## Checker metadata (for organizers / jury)

| Field | Value |
|--------|--------|
| **`attack_data`** | **false** |
| **Vulnerability slots (`vulns`)** | **2** |

---

*This document describes only the fictional scenario and public-facing parameters. It intentionally omits implementation and exploitation detail.*
