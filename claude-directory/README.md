# Unrendered: AI Crawler Checker

Check which text on a page AI crawlers like GPTBot and ClaudeBot can't read. Most AI crawlers don't run JavaScript, so they only get the raw HTML. This plugin gives Claude one skill that reads a page's raw HTML, looks for the text that is missing from it and checks which AI bots robots.txt blocks.

Made by [Mission Growth](https://missiongrowth.io). More about the tool: [missiongrowth.io/tools/unrendered](https://missiongrowth.io/tools/unrendered).

## Use

Ask in plain words, for example:

- "Can ChatGPT read https://example.com/pricing?"
- "Which AI bots does robots.txt block on this site?"
- "Is the text on this page in the HTML, or does JavaScript add it?"

You get a short report with the missing text, the title and robots fields, the blocked bots with the line that blocks them, and what to change.

## What it does and doesn't do

- It is a set of written instructions. It contains no server, no script and no hook, and it installs nothing.
- Claude requests the page you name and its robots.txt with the tools it already has. To compare with the finished page it uses a browser tool if you have one, or asks you to paste a few sentences.
- It doesn't measure a percentage. The free [Unrendered browser extension](https://missiongrowth.io/tools/unrendered) for Chrome and Edge does.
- Requests come from your machine or from Claude, not from the real bots. A site that checks IP addresses may answer them differently.

## Privacy

The plugin sends nothing to Mission Growth. No analytics and no accounts. The page content Claude reads becomes part of your conversation. Privacy policy: [missiongrowth.io/tools/unrendered/privacy](https://missiongrowth.io/tools/unrendered/privacy).

## License

AGPL-3.0-only. See [LICENSE](LICENSE).
