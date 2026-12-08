---
name: blaze-google-search
description: See how a business's website does on Google and work through Blaze AI's Search plan. Use when someone asks about Google rankings, Search Console visits, which searches bring people to their site, SEO, or what to change on their site to get found.
---

# Google Search with Blaze AI

Blaze AI (`https://dfy.blaze.ai/mcp`) reads the site's Google Search Console data and keeps a Search plan of changes worth making, then checks each change 7 and 28 days after it's done.

## Start

1. Call `get_workspace`. If the person has more than one workspace, ask which one, then pass its `workspace_slug` to every later call.
2. The first call opens Blaze in the browser to sign in. The Free plan is free forever.

## Read how the site does

`get_search` gives visits, impressions, click rate and rank over 1, 7 and 28 days, the top searches and pages, and the Search plan: suggestions worth doing, skipped, done with their checks, and set aside. `suggestion_id` reads one in full.

Lead with the searches that bring the most visits and the suggestion most worth doing next.

## Work through the plan

- When the person has made a change live, call `update_search_suggestion` to move it to done, with `posted_url` when it was a new page. Done is final, and Blaze checks it later.
- They can also pause a suggestion, dismiss it so Blaze stops pointing it out, or open it again.

## Let Blaze change the website

`get_websites` lists the connected websites: each one's setup, whether Blaze publishes Search changes there on its own, and the changes Blaze made, with which can still be undone. `update_website` takes the `website_id` and one `action`:

- check_again after the person fixed the site's setup.
- publish_on or publish_off for Blaze making the changes on its own, and pause or resume.
- undo with a `change_id` to put a page back.

publish_on and undo change the live site. Say what will change, and pass `member_approved: true` only once the person says yes in this conversation.

## Change what Blaze aims for

`get_search_strategy` reads the topics and their searches, competitors, searches for the business's name, things it doesn't offer, and the visit goal. `update_search_strategy` changes them, all together or none, naming the version and line ids just read.

Never promise a ranking.
