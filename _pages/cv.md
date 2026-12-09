---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

Education
======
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
======
* Sep. - Dec. 2024: Nethermind PhD Internship
  * Nethermind
  * Duties includes: Study MEV activities and consensus protocols
  
Skills
======
* Proficient in Ethereum fundamentals, familiar with various consensus algorithms.
* Knowledgeable in computer networking, data structures and algorithms, and multiple Linux distributions.
* Experienced with Python, Node.js, Golang, Solidity, and Bash programming languages.
* Skilled in using MySQL, PostgreSQL, ClickHouse, and SQLite databases.
* Competent in TypeScript and Vue.js for web development.

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
{% if site.talks.size > 0 %}
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
{% endif %}
