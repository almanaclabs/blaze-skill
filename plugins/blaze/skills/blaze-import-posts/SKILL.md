---
name: blaze-import-posts
description: Move scheduled posts, drafts and posting times into Blaze AI from Typefully or a CSV file. Use when someone is switching to Blaze from Typefully or another scheduler, or has posts in a spreadsheet to schedule.
---

# Moving posts into Blaze AI

Blaze AI (`https://dfy.blaze.ai/mcp`) can bring drafts, scheduled posts and posting times in from Typefully, or posts from a CSV's rows.

## Start

1. Call `get_workspace`. If the person has more than one workspace, ask which one, then pass its `workspace_slug` to every later call.
2. The first call opens Blaze in the browser to sign in. The Free plan is free forever.
3. Check `get_workspace` lists the accounts the posts are for. If one is missing, `connect_account` gives the person a link to connect it.

## From Typefully

The person does this import in Blaze, because it needs their Typefully API key. Never ask for the key in the chat, and if they paste it, don't pass it to a tool.

Send them to `https://dfy.blaze.ai`: open the workspace, then Integrations, then Import, and choose Typefully. Blaze asks for the key there, shows the accounts it matched, and erases the key when the import ends. Then go to "After the import".

## From a CSV or spreadsheet

1. Read the file yourself, then start the import with `import_posts`: pass `source: "rows"` with one object per row in `rows`: its words, and its date, time, platform and image links when the file has them. A row without a date comes in as a draft.
2. Call `import_posts` again with the `import_id` it returned to see how it went and which accounts it matched.
3. Once its accounts are listed and the person agrees, call it with `import_id` and `confirm: true` to copy the posts in. `accounts` maps a listed key to a different `account_id`, or to null to leave it out.

Only the workspace's owner can import.

Scheduled posts arrive waiting for the owner's OK: nothing goes out until they approve each one in Blaze.

## After the import

- `list_posts` shows what came in.
- `get_posting_times` and `update_posting_times` read and set the weekly posting times. Posts waiting in the queue keep their order on the new times.
