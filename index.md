---
layout: base.liquid
title: Harshavardhan Lingampally
---

I build AI agents and the platforms they run on. I write about what I learn building software and working with robots.

[Selected work](#selected-work) · [Live projects](#live-projects) · [Writing](#writing)

<h2 id="selected-work">Selected work</h2>

### AgentScript

I helped build AgentScript at Salesforce. It lets developers define where an agent can use its judgment and where it has to follow explicit rules, including when it can call a tool.

### Managed agents runtime

I helped build the managed runtime that executes agent sessions, along with the Agent Primitives SDK developers use to assemble agents.

### Workflow automation at scale

Before working on agents, I built distributed workflow execution for Salesforce Flow. I worked on scheduled and asynchronous flows: how to dispatch work when it’s due, recover from failures, and keep retries from repeating work that already succeeded.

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
