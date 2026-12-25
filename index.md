---
layout: base.liquid
title: Harshavardhan Lingampally
---

I build AI agents and the platforms they run on. At Salesforce, I helped build AgentScript so developers can decide when an agent follows a rule and when it uses its judgment. I also worked on the Agent Primitives SDK for building agents and the managed runtime that runs their sessions.

Before that, I built distributed workflows for Salesforce Flow. My focus was getting scheduled work to run on time and making sure a failed workflow could pick up where it left off without repeating work that had already succeeded.

[Live projects](#live-projects) · [Writing](#writing)

<h2 id="live-projects">Live projects</h2>

### Travel Days

Travel Days is a Claude plugin for planning trips. Tell Claude where you're going, and it keeps your days, stops, stays, and transit in one itinerary. It's free with a Google account.

[Add to Claude](https://claude.ai/directory/connectors/travel-days)

<div class="chat" role="group" aria-label="Example: planning a trip in Claude">
    <div class="chat-you"><strong>You</strong><p>Start a Travel Days trip to Japan, November 14 to 20. I want temples, Mount Fuji, and one night in Tokyo.</p></div>
    <div><strong>Claude</strong><p>Your trip is ready. Here’s a start:</p>
        <ul>
            <li><strong>Nov 14</strong> Kiyomizu-dera, before sunset</li>
            <li><strong>Nov 16</strong> Lake Kawaguchi, for Mount Fuji</li>
            <li><strong>Nov 18</strong> Shibuya Crossing, after dark</li>
        </ul>
        <p>Only you can see it. Want me to fill in the days between?</p></div>
</div>

Later, ask to see the trip so far, and Claude shows it as a card with your photos.

<div class="chat" role="group" aria-label="Example: looking at a trip in Claude">
    <div class="chat-you"><strong>You</strong><p>Show me my Japan trip so far.</p></div>
    <div><strong>Claude</strong>
        <img src="/assets/images/travel-days/recap-card.webp" width="800" height="1488" loading="lazy" alt="Travel Days trip card in Claude: Autumn in Japan, November 14 to 20, with three visited stops and their photos, Kiyomizu-dera, Lake Kawaguchi, and Shibuya Crossing"></div>
</div>

<small>Example trip.</small>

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
