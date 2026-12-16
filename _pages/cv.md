---
layout: archive
title: "Résumé"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}
{% include ordered-publications.html %}

Education
------
* 2024.09 - 2028.06: *Ph.D. Student* in School of Data Science, Fudan University. (Expected)
  * Majored in: Electronic Information
  * Worked in: [FDUVIS](https://fduvis.net/)
* 2022.02 - 2024.08: *Research Assistant* in School of Data Science, Fudan University.
  * Worked in: [FDUVIS](https://fduvis.net/)
* 2018.10 - 2021.10: *Master Student* at Graduate School of Science and Engineering, Chiba University
  * Majored in: Information Engineering
  * Worked in: [S-Lab](https://www.s-lab.nd.chiba-u.jp/)
* 2014.09 - 2018.06: *Bachelor Student* at Faculty of Electronic and Information Engineering, Xi’an Jiaotong University
  * Majored in: Information Engineering

Work experience
------
* Sep. - Dec. 2024: Nethermind PhD Internship
  * Nethermind
  * Duties includes: Study MEV activities and consensus protocols
  
Technical Skills & Research Expertise
------
{: #skills}

* **Artificial Intelligence & LLMs** — LLM-assisted programming, prompt engineering, context construction, and LLM evaluation for software debugging.
* **Visual Analytics & HCI** — Interactive visualization, graph visualization, human-AI interaction, and user-centered system design and evaluation.
* **Blockchain & Cryptography** — Ethereum consensus protocols, MEV analysis, smart contracts, zero-knowledge proofs, and arithmetic circuit analysis.
* **Programming & Development** — Python, TypeScript, JavaScript, Go, Solidity, Circom, and Bash.
* **Data Engineering** — Large-scale data collection, processing, and analysis with PostgreSQL, ClickHouse, MySQL, and SQLite.
* **Web Technologies** — Vue.js, D3.js, Node.js, and interactive visual analytics system development.

Honors and Awards
------
{% include awards.html %}

Publications
------
  <ul>{% for post in ordered_publications %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
{% if site.talks.size > 0 %}
Talks
------
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
{% endif %}
