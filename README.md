# AI Reels Generate for Claude

- **AI images** with Nano Banana 2 and Nano Banana Pro: from a prompt and up to 3 reference photos.
- **AI video clips** with Gemini Omni Flash (3 to 15 seconds), Veo 3.1 and Veo 3.1 Fast (8 seconds), with sound, from a prompt or a first
  frame.
- **Whole Shorts from an idea**: the `ai-short` skill plans the hook and the shots, makes the frames
  first, animates the ones you approve and, with the AI Reels connector also on, joins them with
  captions and music.
- Same account, credits and projects as [AI Reels](https://aireels.co): new images can go straight
  into a reel project.

Every price is shown in credits before anything is spent; a failed generation gives its credits
back.

This repository is the Claude plugin: a connector to the hosted AI Reels Generate MCP server
(`https://aireels.co/mcp/gen`) and two skills that teach Claude to use it. Reels from your photos and
clips from long videos are in the `ai-reels` plugin
([ai-reels/ai-reels-marketplace](https://github.com/ai-reels/ai-reels-marketplace)).

## Install

**Claude Code / paid Claude plans**

```bash
claude plugin marketplace add ai-reels/ai-reels-generate
claude plugin install ai-reels-generate@ai-reels-generate-marketplace
```

Then sign in: in Claude Code run `/mcp`, pick `ai-reels-generate` and authenticate; in claude.ai or
Claude Desktop open *Settings → Connectors* and click *Connect* next to AI Reels Generate.

**Free Claude plan**

1. *Settings → Connectors → Add custom connector*, URL `https://aireels.co/mcp/gen`, then *Connect*.
2. Download the skill ZIPs from the [latest release](https://github.com/ai-reels/ai-reels-generate/releases/latest)
   and upload them in *Settings → Capabilities → Skills*.

Step-by-step guide: https://aireels.co/connect/generate

## Development

```bash
node scripts/validate-skills.mjs                   # frontmatter, names, versions
claude plugin validate ./plugins/ai-reels-generate # plugin manifest
claude plugin validate .                           # marketplace manifest
scripts/version-sync.sh 0.1.1                      # bump the version everywhere
scripts/build-skill-zips.sh                        # dist/*.zip for the free-plan path
```

Try a local server: `claude mcp add --transport http ai-reels-generate-dev http://localhost:4000/mcp/gen`.

This plugin must never be added to the `ai-reels-marketplace` repository: that one is submitted to
the Claude directory, whose policy excludes AI image and video generation.
