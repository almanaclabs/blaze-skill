# Blaze AI plugin

Made by [Blaze](https://www.blaze.ai), which links to this repository from [blaze.ai/cli](https://www.blaze.ai/cli) and [blaze.ai/agents](https://www.blaze.ai/agents).

Just launched? Blaze AI writes your first posts in your brand and schedules them to Instagram, Facebook, LinkedIn, X, Threads, Bluesky and your Google listing.

This plugin adds two things to your assistant:

- seven skills that tell it how to do each job with Blaze, writing every post as a draft for you to read and scheduling only the posts you approve:
  - `blaze-marketing`: plan, draft and schedule launch posts
  - `blaze-weekly-review`: how the posts did, and next week's drafts
  - `blaze-social-replies`: answers to comments on your posts, ready for you to post
  - `blaze-brand-kit`: the voice, offers, photos and rules every post is written from
  - `blaze-social-profiles`: handles and profile words for each platform
  - `blaze-google-search`: how your site does on Google, and what to change
  - `blaze-import-posts`: bring your posts over from Typefully or a spreadsheet
- Blaze's remote MCP server, `https://dfy.blaze.ai/mcp`. It runs on Blaze's servers, so nothing is installed on your computer.

Blaze needs no API key. The first time your assistant calls Blaze, you sign in to Blaze in your browser and approve the connection. The Free plan is free forever: [create an account](https://dfy.blaze.ai/signup?utm_source=claude-plugin-directory&utm_medium=directory&utm_campaign=blaze-skill).

## Install

In Claude Code:

```bash
claude plugin marketplace add almanaclabs/blaze-skill
claude plugin install blaze@blaze
```

## Try it

- "I just launched Pocket Pantry, a meal-prep app for busy parents. Read my business in Blaze and plan my first two weeks of posts as drafts."
- "Schedule the launch post for tomorrow at 9am on my Instagram account."
- "How did my posts do this week, and what should I post next?"

Posts wait for your OK, unless you turn on automatic approval.

## What the tools do

Blaze's server offers the tools below. Which ones you see depends on your plan and on your role in the workspace. Blaze checks that role on every call, so an assistant can do only what you could do in Blaze yourself. Your assistant is told to ask you before it publishes, spends money or credits, or removes something, and your assistant app has its own tool permissions on top.

### Publish or send something people outside Blaze can see

- `create_post`, `edit_post`: write and change drafts. With your approval they also publish a post now or schedule it on your connected accounts.
- `confirm_post`: when a post stopped partway, record whether it went out, or send it again.
- `update_replies`: post an answer you approved to a comment or review, rewrite it, or take it off your list.
- `engage`: post a reply or quote you approved on a post by someone you follow in Blaze.
- `review_requests`: draft emails asking your customers for a Google review, and send the ones you approve.
- `update_business_profile`, `undo_business_profile_change`, `add_business_profile_photo`, `remove_business_profile_photo`: change the details and photos on your connected Google listing, or put them back.
- `run_ad`, `pause_all_ads`: start an ad, which spends from the ad budget you approved, or pause and restart them all.
- `update_website`: turn Blaze's publishing of search changes to your website on or off, or undo a change.
- `update_team`: invite someone to the workspace by email, change their role or remove them.

`draft_reply` only writes an answer for you to read. It never sends it.

### Let Blaze work without asking each time

These change standing settings. Posts wait for your OK unless you turn that off here or in Blaze's settings.

- `update_auto_approval`, `update_approval`, `update_post_approver`: choose what Blaze may approve itself, what it asks about, and who approves posts.
- `update_weekly_posts`, `undo_weekly_posts`: have Blaze write each week's posts, or take back the latest week.
- `update_campaign`, `use_campaign_idea`: start or change a campaign, which drafts posts and uses credits.
- `update_search_autopilot`, `add_search_page`: set how many search pages Blaze publishes each week, or add one.
- `update_hide_rules`: choose which kinds of replies Blaze hides.
- `update_strategy_rule`, `update_growth_plan`, `correct_strategy_assumption`: approve or change your marketing strategy and its rules.

### Delete, remove or cancel

- `delete_workspace`: delete the whole workspace after a 7-day hold. Its posts, chats, accounts and files are then gone for good. Owners only.
- `disconnect_account`: disconnect a connection and every account it reached. Its saved reply samples, and a Google listing's saved numbers and photos, are erased for good. Owners only.
- `remove_account`: remove one account from a connection. Its scheduled posts are canceled. Owners only.
- `delete_post`, `delete_campaign`: delete a draft or a campaign. Both can be undone. Neither removes a post that's already out.
- `unschedule_post`: stop a scheduled post from going out.
- `undo_upgrade_posts`: make posts scheduled by the upgrade to the new Blaze wait for your OK again.
- `start_again`: rebuild your Brand Kit and strategy from your website. It shows what changes first and can be undone.
- `skip_ad`: skip an ad that isn't live yet, so it's never made or run.
- `write_document`, `update_media`: besides saving, these can delete a document, which can be restored, or take an imported photo out of your library.
- `end_plan`: end your paid plan on its renewal day, or take that back.

### Connect accounts

- `connect_account`: give you a link to connect an account. You approve it on that platform's own page, and your assistant never sees the password.
- `choose_account`: pick which accounts a connection covers.

### Plans, credits and budgets

None of these takes a card number. Payment happens on Stripe's pages, which you open yourself.

- `choose_plan`, `keep_upgraded_plan`, `open_billing_portal`: give you a link to Stripe.
- `update_seats_add_on`, `update_accounts_add_on`, `update_ads_add_on`: add or remove a paid extra.
- `update_credit_limits`: choose whether work goes on, and is billed, past the month's credits.
- `propose_ad_budget`, `set_ad_target`: ask for a new ad budget, which an owner approves in Blaze, or set the most you'd pay for a customer.

### Make and edit content in Blaze

These save to your Blaze workspace and publish nothing. Some use credits.

- Images and video: `make_graphic`, `edit_graphic`, `preview_graphic`, `make_image`, `edit_photo`, `make_video`, `edit_video`, `cut_video`, `add_media`, `update_media`, `import_website_photos`.
- Ads: `plan_ads`, `save_ad`, `edit_ad`, `copy_ad`, `try_openings`, `run_own_media`.
- Brand and business: `update_brand_kit`, `match_fonts`, `update_memories`, `update_workspace`, `write_document`.
- Planning: `import_posts`, `update_ideas`, `update_posting_times`, `update_profile_setup`, `mark_todos`.
- Search: `update_search_strategy`, `update_search_suggestion`, `scan_map_pack`.

### Read only

- Your workspace: `get_workspace`, `get_settings`, `get_setup`, `get_plans`, `get_memories`, `get_brand_kit`, `get_websites`, `get_profile_setup`, `list_todos`, `read_guide`.
- Posts and replies: `list_posts`, `get_post`, `get_posting_times`, `list_replies`, `list_ideas`, `list_campaigns`, `list_campaign_ideas`, `get_first_week`.
- Results: `get_performance`, `get_growth_plan`, `get_search`, `get_search_strategy`, `get_business_profile`, `get_map_pack`, `get_ad`, `get_ad_budget`.
- Looking things up: `find_photos`, `find_music`, `find_templates`, `find_accounts_to_tag`, `search_fonts`, `look_at_account`.

## What data goes to Blaze

- **What your assistant sends.** Each tool call goes to `https://dfy.blaze.ai/mcp` with only what that call needs: the words of a post, a photo or link you asked it to use, rows from a spreadsheet you asked it to import, or a customer's name and email if you ask for a review request. The plugin has no scripts or hooks, and it doesn't send your files or the rest of your chat.
- **What Blaze sends back.** Your own workspace's data: drafts, posts, replies, results and settings.
- **Where it goes next.** When you publish, Blaze sends the post to the accounts you chose. Blaze's [privacy policy](https://www.blaze.ai/privacy-policy) covers how it stores and uses your data.
- **Sign-in.** You sign in on Blaze's own page. Your assistant app keeps the access token and sends it only to Blaze's server.
- **Other services' keys.** The skills never ask for a password or an API key. To import from Typefully, you enter your Typefully API key on Blaze's own import page. Blaze receives that key, uses it to read your Typefully account, and erases it when the import ends.

## Support

support@blaze.ai · [Privacy policy](https://www.blaze.ai/privacy-policy) · [Terms](https://www.blaze.ai/terms)
