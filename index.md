---
layout: base.liquid
title: Harshavardhan Lingampally
---

I build tools for AI agents and write about what I learn building software and working with robots.

[Live projects](#live-projects) · [Writing](#writing)

<h2 id="live-projects">Live projects</h2>

### Travel Days

Plan trips together, keep a shared itinerary, and turn the trip into a photo journal. The website is live; trip access is by invitation.

[Open Travel Days](https://travel.v17.in)

---

<h2 id="writing">Writing</h2>

{% assign sorted_posts = collections.post | sort: "date" | reverse %}
{% for post in sorted_posts %}
<article>
    <h3><a href="{{ post.url }}">{{ post.data.title }}</a></h3>
    <time>Created: {{ post.date | date: "%B %d, %Y" }}{% if post.data.last_modified_at %} • Updated: {{ post.data.last_modified_at | date: "%B %d, %Y at %H:%M" }}{% endif %}</time>
</article>
{% endfor %}
