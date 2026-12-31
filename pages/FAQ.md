---
layout: default
title: "Frequently Asked Questions"
meta_description: "Search UCLA MDSH questions and answers about admission, fees, international students, English proficiency, coursework and student life."
header:
    title: "Training Next-Generation Health Data Scientists"
    image_fullwidth: "dickson-court-birdview-1200-900.jpeg"
permalink: "/FAQ/"
---

<link rel="stylesheet" href="{{ '/assets/css/faq.css' | relative_url }}">

<main class="faq">
  <h1>{{ page.title }}</h1>
  <p>Find answers about applying to UCLA MDSH, paying for your degree and preparing for classes.</p>

  <div id="faq-top" tabindex="-1">
    <div class="faq-search" role="search" aria-label="Frequently asked questions" hidden>
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input id="faq-query" type="search" aria-label="Search questions and answers" placeholder="Search questions and answers" aria-controls="faq-results">
      <button type="button" id="faq-clear" hidden>Clear</button>
    </div>

    <nav class="faq-topics" aria-label="Browse by topic">
      <h2>Browse by topic</h2>
      <div class="faq-grid">
        {% for topic in site.data.faq %}
          <a href="#{{ topic.id }}">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="{{ topic.icon }}"/></svg>
            {{ topic.title | escape }}
          </a>
        {% endfor %}
      </div>
    </nav>

    <div class="faq-tools" hidden>
      <span role="status" aria-live="polite"></span>
      <div class="faq-controls">
        <button type="button" id="faq-expand" aria-controls="faq-results">Expand all</button>
        <button type="button" id="faq-collapse" aria-controls="faq-results">Collapse all</button>
      </div>
    </div>
  </div>

  {% comment %}Keep same-site links relative before targeting external HTTP(S) links in the rendered answers.{% endcomment %}
  {% assign site_link = site.url | prepend: '<a href="' | append: '/' %}
  {% assign new_tab_link = '<a target="_blank" rel="noopener" aria-describedby="faq-new-tab" href="http' %}
  <span id="faq-new-tab" hidden>Opens in a new tab</span>
  <div id="faq-results">
    {% for topic in site.data.faq %}
      <section class="faq-topic" aria-labelledby="{{ topic.id }}">
        <h2 id="{{ topic.id }}" tabindex="-1">{{ topic.title | escape }}</h2>
        {% for item in topic.questions %}
          <details id="{{ item.id }}">
            <summary>{{ item.question | escape }}</summary>
            <div class="faq-answer">
              <div class="faq-copy">{{ item.answer | markdownify | replace: site_link, '<a href="/' | replace: '<a href="http', new_tab_link }}</div>
              <a class="faq-link" href="#{{ item.id }}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 15 6-6 M8 11l-3 3a4 4 0 0 0 6 6l3-3 M16 13l3-3a4 4 0 0 0-6-6l-3 3"/></svg>
                Link to this answer
              </a>
            </div>
          </details>
        {% endfor %}
        <a class="faq-back" href="#faq-top"><span aria-hidden="true">↑</span> Back to topics</a>
      </section>
    {% endfor %}
  </div>

  <aside class="faq-actions" aria-label="MDSH next steps">
    <h2>Still have questions?</h2>
    <div>
      <a href="{{ '/contact/' | relative_url }}">Contact Us</a>
      <a href="{{ '/admission/infosession/' | relative_url }}">Attend an Information Session</a>
      <a href="{{ '/apply/' | relative_url }}">Apply Now</a>
    </div>
  </aside>
</main>

<script src="{{ '/assets/js/faq.js' | relative_url }}" defer></script>
