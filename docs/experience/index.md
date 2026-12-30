---
title: Experience
layout: default
has_children: true
has_toc: false
---

# Experience

Research, education, internships, and technical projects focused on robotics, artificial intelligence, and systems engineering.

{% assign experiences = site.pages | where: "parent", "Experience" | sort: "nav_order" %}
<ul class="experience-list">
  {% for work in experiences %}
  <li>
    <a class="experience-card" href="{{ work.url | relative_url }}">
      <span class="experience-logo{% if work.logo_dark_background %} experience-logo-dark{% endif %}">
        <img src="{{ work.affiliation_logo | escape }}" alt="" loading="lazy" referrerpolicy="no-referrer" />
      </span>
      <span class="experience-details">
        <span class="experience-period">{{ work.period | escape }}</span>
        <strong>{{ work.title | escape }}</strong>
        <span class="experience-affiliation">{{ work.affiliation | escape }}</span>
      </span>
    </a>
  </li>
  {% endfor %}
</ul>
