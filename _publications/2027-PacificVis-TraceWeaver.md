---
title: "TraceWeaver: Multi-Level Visual Investigation of Ethereum Arbitrage from Execution Traces"
collection: publications
category: manuscripts
permalink: /publication/traceweaver
featured: true
figure: /images/publications/traceweaver.png
authors: "Junming Ren, Zitong Zeng, Zongkun Jiang, Xuan Chen, Aaron Wiebel, Haoyun Guo, Siming Chen"
status: accepted
venue_short: "PacificVis 2027, TVCG Track"
venue: "IEEE Transactions on Visualization and Computer Graphics"
arxiv: "" # Paste the full arXiv abstract URL here.
citation: 'J. Ren, Z. Zeng, Z. Jiang, <strong>X. Chen</strong>, A. Wiebel, H. Guo, and S. Chen, “TraceWeaver: Multi-Level Visual Investigation of Ethereum Arbitrage from Execution Traces,” accepted for publication in IEEE Transactions on Visualization and Computer Graphics (PacificVis 2027, TVCG Track).'
share: false
---

TraceWeaver reconstructs cyclic atomic arbitrage on Ethereum from opcode-level execution traces. Analysts can select a token transfer, follow the sequence of contract calls, and identify the instructions that produced the transfer. The system links a token flow graph, a call tree, and a control flow graph, even when verified source code and event logs are unavailable.

We evaluated TraceWeaver through four expert interviews and two case studies involving a reverted arbitrage attempt and a transaction with a Uniswap v4 hook whose source code was unverified on Etherscan.
