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

One library for you and your AI agents. Keep versioned documents and a reading list in sync across ChatGPT and Claude. It's a private prototype for now, so only invited accounts can sign in.

<a class="button" href="https://folio.v17.in">Open Folio</a>

</div>
</div>

<div class="app">
<div>

### Travel Days

Travel Days is an AI-first app that helps you build and relive your trips. Plan by chatting with Claude, then look back on the places you went and the photos you took. It's free with a Google account.

<a class="button" href="https://claude.ai/directory/connectors/travel-days">Add to Claude</a>

</div>

<section class="carousel" aria-label="Travel Days in Claude">
    <div class="carousel-controls" hidden>
        <button type="button" data-slide>Plan a trip</button>
        <button type="button" data-slide>See it so far</button>
        <button type="button" class="step" data-step="-1" aria-label="Previous picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button type="button" class="step" data-step="1" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <div class="slides" tabindex="0" role="group" aria-label="Pictures">
        <figure class="snapshot">
            <img src="{{ '/assets/images/travel-days/plan-a-trip.webp' | versioned }}" width="960" height="2062" alt="Example chat with Claude. Asked for a week in Japan, Claude saves a trip in Travel Days: Kyoto, then a night at Lake Kawaguchi, then Tokyo. Asked to slow down in Kyoto, it adds a third day there and moves the later stops.">
            <figcaption>Planning an example trip with Claude.</figcaption>
        </figure>
        <figure class="snapshot">
            <img src="{{ '/assets/images/travel-days/trip-so-far.webp' | versioned }}" width="960" height="2062" alt="Example chat with Claude. Asked “Show me our Japan trip so far,” Claude answers with the Travel Days trip card: Autumn in Japan, November 14 to 20, with photos from three visited stops, Kiyomizu-dera, Lake Kawaguchi, and Shibuya Crossing.">
            <figcaption>Looking back at an example trip with Claude.</figcaption>
        </figure>
    </div>
</section>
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

<script src="{{ '/assets/carousel.js' | versioned }}"></script>
