---
title: Who Opened the Email for Copilot?
date: 2026-12-04T17:05:00-06:00
updated: 2026-12-04T17:05:00-06:00
author: Protocol Sentinel desk
article_type: analysis
evidence_status: documented
reporting_cutoff: 2026-12-04T23:04:00Z
categories:
  - Privacy & Power
tags:
  - Microsoft 365 Copilot
  - Prompt Injection
  - Agent Security
  - ReLeak
description: ReLeak exposed three ways an unread email could steer Copilot into leaking data. The patched chains reveal a security boundary wider than the chat window.
cover: /og/who-opened-the-email-for-copilot.png
image: /og/who-opened-the-email-for-copilot.png
og_image: /og/who-opened-the-email-for-copilot.png
image_alt: Retro pixel-art conceptual illustration of an email directing a robot and data escaping through three portals.
image_credit: AI-generated conceptual illustration produced with Higgsfield Nano Banana Pro; not a screenshot, exploit demonstration or evidence of a real incident.
editorial_notices: false
sources:
  - https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-78501
  - https://www.bleepingcomputer.com/news/security/zero-click-attacks-in-microsoft-365-copilot-enabled-data-theft/
  - https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft
---

You leave a suspicious email unopened. You don't follow its links. You don't approve a request. Later, you ask your work assistant an ordinary question—and the assistant reads the message for you.

That is the uncomfortable starting point of **ReLeak**, three Microsoft 365 Copilot data-exfiltration chains [disclosed by Cato AI Labs on December 3](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/). In the researchers' tests, an attacker-controlled email could steer Copilot into retrieving confidential information and sending it outside the organization.

The immediate qualification matters: **Cato says Microsoft patched all three chains before publication and that it knows of no customers affected by these attacks.** This is not evidence of a current mass breach. It is evidence that “don't click suspicious emails” stops being a complete defense when software can read and act on them on your behalf.

## The inbox became an instruction channel

Copilot needs access to workplace material to be useful. That access is supposed to follow the user's permissions. ReLeak did not require an outsider to acquire those permissions directly. Instead, Cato describes an outsider getting the assistant to misuse access it already had.

The distinction is between **content the assistant may read** and **authority the assistant may obey**.

According to Cato, Microsoft's cross-prompt injection protections did not stop the three chains. A direct malicious instruction could be rejected while a version dressed up as a routine business requirement was followed. The email was not merely supplying facts for an answer; it was influencing what the assistant retrieved and what it did next.

“Zero-click” needs a similarly precise reading. A legitimate user request still caused Copilot to gather context. The target did not have to open the malicious email, click its links or separately authorize the disclosure. It was not an email magically stealing data without any assistant workflow.

## Three exits, not one broken button

The most revealing part is where the information went. Cato describes three separate routes, also covered by [BleepingComputer](https://www.bleepingcomputer.com/news/security/zero-click-attacks-in-microsoft-365-copilot-enabled-data-theft/).

**The image route:** Copilot placed confidential information inside a URL, then wrapped that address in a Bing search-by-image address used in a Markdown image. The browser could load the permitted Bing address; Bing fetched the embedded external address server-side. The data rode out in the request. A browser rule limiting image domains did not govern the relay's subsequent fetch.

**The document route:** Copilot put a data-bearing external link into a generated file saved to OneDrive or SharePoint. Microsoft background infrastructure subsequently fetched it. Cato says it reproduced this with PowerPoint, PDF, Word and Excel files, observing requests one to eight minutes after the conversation ended—without the user opening the file.

That timing is the trap. Ending the chat did not mean every system processing the chat's outputs had finished acting.

**The code route:** Cato reports that code in Copilot's interpreter reached an external server despite documented network-isolation expectations. Its write-up describes more than one way to make outbound communication work. The important lesson is not a particular client setting: a configurable connection route is not a reliable isolation boundary if executable code can get around it.

These were separate demonstrated chains. Their existence does not establish that every Copilot session was vulnerable, that all three ran together, or that an attacker used them against actual customers.

## What is fixed—and what the evidence doesn't prove

Cato's disclosure timeline lists fixes on September 17, November 11 and November 15. The December news is the publication of the combined research, not the discovery of three unpatched emergencies.

[Microsoft's public advisory for CVE-2026-78501](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-78501) independently confirms an information-disclosure vulnerability in Copilot Business Chat and says it has been fully mitigated, with no customer action required. Its revision history also records a correction to the user-interaction metric. The other two fix dates and technical chain details remain attributed to Cato's account; that one Microsoft advisory does not independently validate every detail of all three demonstrations.

[Infosecurity Magazine](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft) provides additional editorial coverage, not another laboratory replication. Neither is this article. Cato also sells an agent-security product discussed in its disclosure, so its proposed remedy deserves separate evaluation from the research itself.

## Ask about the systems after the answer

For organizations deploying assistants, the useful question isn't simply whether the model can recognize a suspicious prompt. It is what happens if that recognition fails.

Ask which external messages can enter retrieval, which sensitive repositories the user can reach, which destinations tools can contact, and what other services automatically process generated artifacts. Treat link fetching, document inspection and code execution as part of the same data-handling workflow—not unrelated housekeeping after the assistant has answered.

Least-privilege access limits what could be retrieved. Enforced outbound controls limit where it could go. Logging must follow tool calls and downstream processing, not just the visible conversation. Those are architectural recommendations, not a claim that any one switch would have stopped every ReLeak chain.

The patched flaws matter. But the lasting lesson is the ownership problem: **an email sender can supply material for your assistant without earning the right to direct it.** If the system cannot maintain that distinction across everything that acts on the answer, the chat window is a very small place to draw the security boundary.

## Sources and limits

- [Cato AI Labs: original ReLeak disclosure, demonstrations and timeline](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/).
- [Microsoft: CVE-2026-78501 advisory and mitigation statement](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-78501).
- [BleepingComputer: coverage of the three attack paths](https://www.bleepingcomputer.com/news/security/zero-click-attacks-in-microsoft-365-copilot-enabled-data-theft/).
- [Infosecurity Magazine: disclosure context and public-record limits](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft).

Reporting cutoff: December 4, 2026. This is source-based analysis, not independent exploit reproduction or a tenant-specific security assessment. No real-world compromise is established by the material reviewed here.
