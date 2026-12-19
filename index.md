---
layout: base.liquid
title: Harshavardhan Lingampally
---

I build AI agents and the platforms they run on. At Salesforce, I helped build AgentScript so developers can decide when an agent follows a rule and when it uses its judgment. I also worked on the Agent Primitives SDK for building agents and the managed runtime that runs their sessions.

Before that, I built distributed workflows for Salesforce Flow. My focus was getting scheduled work to run on time and making sure a failed workflow could pick up where it left off without repeating work that had already succeeded.

[Live projects](#live-projects) · [Writing](#writing)

<h2 id="live-projects">Live projects</h2>

### Travel Days

Plan trips together, keep a shared itinerary, and turn the trip into a photo journal. The website is live; trip access is by invitation.

[Open Travel Days](https://travel.v17.in)

---

<h2 id="writing">Writing</h2>

{% assign sorted_posts = collections.post | sort: "date" | reverse %}
{% for post in sorted_posts %}
{% if post.fileSlug != "can-gptoss20b-create-a-bill-splitting-app" %}
<article>
    <h3><a href="{{ post.url }}">{{ post.data.title }}</a></h3>
    <time>Created: {{ post.date | date: "%B %d, %Y" }}{% if post.data.last_modified_at %} • Updated: {{ post.data.last_modified_at | date: "%B %d, %Y at %H:%M" }}{% endif %}</time>
</article>
{% endif %}
{% endfor %}
