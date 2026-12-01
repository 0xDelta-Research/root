```
 ██████╗ ██╗  ██╗██████╗ ██████╗ ██╗  ████████╗ █████╗
██╔═████╗╚██╗██╔╝██╔══██╗╚════██╗██║  ╚══██╔══╝██╔══██╗
██║██╔██║ ╚███╔╝ ██║  ██║ █████╔╝██║     ██║   ███████║
████╔╝██║ ██╔██╗ ██║  ██║ ╚═══██╗██║     ██║   ██╔══██║
╚██████╔╝██╔╝ ██╗██████╔╝██████╔╝███████╗██║   ██║  ██║
 ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═════╝ ╚══════╝╚═╝   ╚═╝  ╚═╝
```

# 0xDelta Research

**Offensive & defensive security research collective.**
Public intelligence archive at **[0xdelta.org](https://0xdelta.org)**.

`static` · `no-tracking` · `no-marketing` · `no-filler`

---

we are a closed group of offensive and defensive security practitioners.
we don't do marketing. we don't do certifications.
we work in the environments where attacks happen for real.

this repository is the source code for **[0xdelta.org](https://0xdelta.org)** — our public intelligence archive.
the site is open. the team is not.

---

## Mission

We dissect real-world threats and break real-world systems, then write down exactly how
and why — in the open. Every report on [0xdelta.org](https://0xdelta.org) is technical,
reproducible, and published only after it has been through the team.

If it's here, it went through the team. If it didn't, it's not here.

## Research Divisions

**🔴 Red Team — Offensive**
Offensive Techniques · Web Security · API Security · Network Security · Cloud Security ·
Active Directory · CVE Research · Bug Bounty

**🔵 Blue Team — Defensive**
Malware Analysis & Reverse Engineering · Threat Hunting · Detection Engineering ·
Cyber Threat Intelligence · OSINT · Privacy & Compliance

## Featured Research

| Report | Division | Author |
|--------|----------|--------|
| [Fake DocuSign / DANFE-NFe Phishing Delivering an HVNC Windows Backdoor](https://0xdelta.org/blog/blue-team/malware-analysis-reverse-engineering/hvnc-windows-backdoor/) — four-stage chain, keylogging & Firefox artifact theft over raw-TCP C2 | Malware Analysis | 0x_OLYMPUS |
| [Hardcoded App Key — Unauthenticated Remote Config Exposure & Data Poisoning](https://0xdelta.org/blog/red-team/offensive-techniques/hardcoded-app-key-remote-config-data-poisoning-1/) | Offensive Techniques | E0B3 |
| [Dissecting IDOR — Hidden Resources Still Reachable Through the API](https://0xdelta.org/blog/red-team/web-security/dissecting-idor/) | Web Security | SERROS404 |
| [ValleyRAT via Trojanized DingTalk Downloader](https://0xdelta.org/blog/blue-team/malware-analysis-reverse-engineering/valleyrat/) — NVIDIA DLL sideloading & process injection | Malware Analysis | 0x_OLYMPUS |
| [UpCrypter Loader Delivering XWorm V5.6 RAT](https://0xdelta.org/blog/blue-team/malware-analysis-reverse-engineering/xworm-ucrypter-rat/) — full-chain analysis & config extraction | Malware Analysis | 0x_OLYMPUS |
| [EvilSoul1337 — Stealer-as-a-Service](https://0xdelta.org/blog/blue-team/malware-analysis-reverse-engineering/evilsoul1337/) | Malware Analysis | 0x_OLYMPUS |
| [Critical 10.0 — Full BI Infrastructure Compromise](https://0xdelta.org/blog/red-team/web-security/critical-microstrategy-default-creds/) | Web Security | SERROS404 |
| [TheGentlemen Ransomware — Threat Overview](https://0xdelta.org/blog/blue-team/cyber-threat-intelligence/thegentlemen-ransomware-overview/) | Threat Intel | ANKHCORP |
| [Critical IDOR in a PIX Payment Gateway](https://0xdelta.org/blog/blue-team/cyber-threat-intelligence/pix-gateway-idor/) | Threat Intel | 0x_OLYMPUS |
| [Threat Actor Profile: Midia22](https://0xdelta.org/blog/blue-team/threat-hunting/midia22/) | Threat Hunting | MENSVR |

> Full archive → **[0xdelta.org/blog](https://0xdelta.org/blog)**

## Operators

| Operator | Division | Focus |
|----------|----------|-------|
| **[0x_OLYMPUS](https://www.linkedin.com/in/moises-cerqueira/)** | 🔵 Threat Research Lead | APT tracking, malware analysis, reverse engineering |
| **[SPECIEUNKN0WN_](https://github.com/stnert)** | 🔵 SOC Lead | Hardening, Data Privacy, Security Operations |
| **[MENSVR](https://mensvr.com/)** | 🟣 Counter Adversary | Purple ops, threat hunting, malware analysis |
| **[SERROS404](https://github.com/serros404)** | 🔴 Web Security Team | Web & API exploitation, bug bounty |
| **[E0B3](https://github.com/Hunter-scriptkiddie)** | 🔴 Web Security Team | Bug hunting, recon methodology, tooling |
| **[41NS0PH4UR](https://github.com/41NS0PH4UR)** | 🔵 Threat Hunter | Threat hunting, adversary detection, perimeter security (firewalls, proxies, EDR) |

## Responsible Disclosure

Offensive research published here is conducted against systems we are authorized to test
or as part of coordinated, responsible disclosure. When we find a vulnerability in a
third-party product or service, we contact the affected party and allow remediation time
before publishing.

Reporting something to us, or affected by a report? → **root@0xdelta.org** (PGP below).

## Contact

```
github   → github.com/0xDelta-Research
linkedin → linkedin.com/company/0xdeltaresearch
web      → 0xdelta.org
contact  → root@0xdelta.org
```

**PGP** — sensitive intel and responsible disclosure must be encrypted.
Public key at [0xdelta.org/contact](https://0xdelta.org/contact).
Fingerprint: `29C7 138E 62E3 39CF CF67 E9FA B1D6 9660 A13D 37C2`

## Legal & Disclaimer

All content is provided **for educational and defensive purposes only**. Indicators,
samples, and techniques are published to help defenders detect and respond to real
threats. 0xDelta Research does not endorse, and is not responsible for, any misuse of the
information herein. Offensive findings are the result of authorized assessments or
responsible disclosure.

---

## About this repository

Source for [0xdelta.org](https://0xdelta.org) — a 100% static site.

**Stack:** Astro · React · Tailwind CSS · deployed on GitHub Pages.

```
// this repo accepts no external contributions
// the code is public because hiding it would be pointless
// 0x44 0x45 0x4C 0x54 0x41
```

> *"if you're looking for marketing-safe security, we're not it."*
