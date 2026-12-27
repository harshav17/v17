---
layout: base.liquid
title: Harshavardhan Lingampally
home: true
---

<div class="hero">
<div class="hero-text">

# Harshavardhan Lingampally

I build AI agents and the platforms they run on. I’m also exploring robotics.

At Salesforce, I helped build AgentScript, which lets developers decide when an agent follows a rule and when it uses its judgment, and the Agent Primitives SDK for building agents. Patents are filed on both. I also worked on the managed runtime for agent sessions and on deep-dive workflows.

Before that, I built distributed Salesforce Flow workflows for jobs that run on schedule, resume where they left off, and recover from failures without repeating completed work.

[Live projects](#live-projects) · [Writing](#writing)

</div>
{%- for name in looks.all %}
{% assign look_drawing = "looks/" | append: name | append: "/drawing" -%}
<template id="{{ name }}-drawing">{% include look_drawing %}</template>
{%- endfor %}
<script>useLook("drawing")</script>
{%- assign look_drawing = "looks/" | append: looks.fallback | append: "/drawing" %}
<noscript>{% include look_drawing %}</noscript>
<script src="{{ '/assets/line.js' | versioned }}"></script>
<script src="{{ '/assets/steps.js' | versioned }}"></script>
<script src="{{ '/assets/harry-potter.js' | versioned }}" defer></script>
</div>

<section class="band">

<h2 id="live-projects">Live projects</h2>

<div class="app">
<div>

### Folio

One library for you and your AI agents. Keep versioned documents and a reading list in sync across ChatGPT and Claude.

<p class="add">
    <a class="button" href="https://claude.ai/customize/connectors">{% include "icons/claude.svg" %}Add to Claude</a>
    <a class="button" href="https://chatgpt.com/plugins">{% include "icons/openai.svg" %}Add to ChatGPT</a>
    <a href="https://folio.v17.in">Open Folio</a>
</p>

</div>

<ul class="shots" aria-label="Pictures of Folio">
    <li><a href="{{ '/assets/images/folio/update-a-plan.webp' | versioned }}"><img src="{{ '/assets/images/folio/update-a-plan.webp' | versioned }}" width="960" height="2062" alt="Example chat with Claude. Asked what was worked out with ChatGPT about a balcony garden, Claude finds the plan in Folio. Asked to move the tomatoes to May and add a compost bin, it saves a new version.">Update a plan</a></li>
    <li><a href="{{ '/assets/images/folio/read-the-plan.webp' | versioned }}"><img src="{{ '/assets/images/folio/read-the-plan.webp' | versioned }}" width="960" height="2062" alt="An example document in Folio, “Balcony garden plan,” with a table of what to plant each month and a list of things to do before spring.">Read it</a></li>
    <li><a href="{{ '/assets/images/folio/your-library.webp' | versioned }}"><img src="{{ '/assets/images/folio/your-library.webp' | versioned }}" width="960" height="2062" alt="An example Folio library, with a search box above a list of saved documents and links.">See it all</a></li>
</ul>
</div>

<div class="app">
<div>

### Travel Days

Travel Days is an AI-first app that helps you build and relive your trips. Plan by chatting with Claude, then look back on the places you went and the photos you took. It's free with a Google account.

<p class="add">
    <a class="button" href="https://claude.ai/directory/connectors/travel-days">{% include "icons/claude.svg" %}Add to Claude</a>
    <a class="button" href="https://chatgpt.com/plugins">{% include "icons/openai.svg" %}Add to ChatGPT</a>
</p>

</div>

<ul class="shots" aria-label="Pictures of Travel Days">
    <li><a href="{{ '/assets/images/travel-days/plan-a-trip.webp' | versioned }}"><img src="{{ '/assets/images/travel-days/plan-a-trip.webp' | versioned }}" width="960" height="2062" alt="Example chat with Claude. Asked for a week in Japan, Claude saves a trip in Travel Days: Kyoto, then a night at Lake Kawaguchi, then Tokyo. Asked to slow down in Kyoto, it adds a third day there and moves the later stops.">Plan a trip</a></li>
    <li><a href="{{ '/assets/images/travel-days/trip-so-far.webp' | versioned }}"><img src="{{ '/assets/images/travel-days/trip-so-far.webp' | versioned }}" width="960" height="2062" alt="Example chat with Claude. Asked “Show me our Japan trip so far,” Claude answers with the Travel Days trip card: Autumn in Japan, November 14 to 20, with photos from three visited stops, Kiyomizu-dera, Lake Kawaguchi, and Shibuya Crossing.">See it so far</a></li>
</ul>
</div>
</section>

<section class="band">

<h2 id="writing">Writing</h2>

<ul class="posts">
{%- assign sorted_posts = collections.post | sort: "date" | reverse -%}
{%- for post in sorted_posts -%}
{%- if post.fileSlug != "can-gptoss20b-create-a-bill-splitting-app" %}
    <li><a href="{{ post.url }}">{{ post.data.title }}</a> <time datetime="{{ post.date | date: "%Y-%m-%d" }}">{{ post.date | date: "%B %-d, %Y" }}</time></li>
{%- endif -%}
{%- endfor %}
</ul>
</section>

<script src="{{ '/assets/pictures.js' | versioned }}"></script>
