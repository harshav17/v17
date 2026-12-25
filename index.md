---
layout: base.liquid
title: Harshavardhan Lingampally
---

I build AI agents and the platforms they run on. At Salesforce, I helped build AgentScript so developers can decide when an agent follows a rule and when it uses its judgment. I also worked on the Agent Primitives SDK for building agents and the managed runtime that runs their sessions.

Before that, I built distributed workflows for Salesforce Flow. The hard problems were the ones always-on agents run into today: waking up on schedule, picking up where they left off, and recovering from a failure without repeating work that already succeeded.

[Live projects](#live-projects) · [Writing](#writing)

<h2 id="live-projects">Live projects</h2>

### Travel Days

Travel Days is an AI-first app that helps you build and relive your trips. Plan by chatting with Claude, then look back on the places you went and the photos you took. It's free with a Google account.

[Add to Claude](https://claude.ai/directory/connectors/travel-days)

<figure class="snapshot">
    <img src="/assets/images/travel-days/planning-in-claude.webp" width="960" height="1584" alt="Example chat with Claude. Asked for a week in Japan, Claude saves a trip in Travel Days: Kyoto, then a night at Lake Kawaguchi, then Tokyo. Asked to slow down in Kyoto, it adds a third day there and moves the later stops.">
    <figcaption>Planning an example trip with Claude.</figcaption>
</figure>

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
