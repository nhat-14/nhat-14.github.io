---
title: Experience
layout: default
has_children: true
has_toc: false
---

<div class="lang-en" lang="en" markdown="1">
# Experience

Research, education, internships, and technical projects focused on robotics, artificial intelligence, and systems engineering.
</div>
<div class="lang-ja" lang="ja" markdown="1">
# 経歴・活動

ロボティクス、人工知能、システム工学を中心とした研究、教育、インターンシップ、技術プロジェクト。
</div>

{% assign experiences = site.pages | where: "parent", "Experience" | sort: "nav_order" %}
<ul class="experience-list">
  {% for work in experiences %}
  <li>
    <a class="experience-card" href="{{ work.url | relative_url }}">
      <span class="experience-logo{% if work.logo_dark_background %} experience-logo-dark{% endif %}">
        <img src="{{ work.affiliation_logo | escape }}" alt="" loading="lazy" referrerpolicy="no-referrer" />
      </span>
      <strong class="experience-title"><span class="lang-en" lang="en">{{ work.title | escape }}</span><span class="lang-ja" lang="ja">{{ site.data.ja.titles[work.title] | default: work.title | escape }}</span></strong>
      <span class="experience-affiliation"><span class="lang-en" lang="en">{{ work.affiliation | escape }}</span><span class="lang-ja" lang="ja">{{ site.data.ja.affiliations[work.affiliation] | default: work.affiliation | escape }}</span></span>
      <span class="experience-period"><span class="lang-en" lang="en">{{ work.period | escape }}</span><span class="lang-ja" lang="ja">{{ work.period | replace: 'present', '現在' | escape }}</span></span>
    </a>
  </li>
  {% endfor %}
</ul>
