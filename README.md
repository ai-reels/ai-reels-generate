# AI Reels Generate for Claude

- **AI images** with Nano Banana 2 and Nano Banana Pro: from a prompt and up to 3 reference photos.
- **AI video clips** with Gemini Omni Flash (3 to 15 seconds), Veo 3.1 and Veo 3.1 Fast (8 seconds), with sound, from a prompt or a first
  frame.
- **Whole Shorts from an idea**: the `ai-short` skill plans the hook and the shots, makes the frames
  first, animates the ones you approve and, with the AI Reels connector also on, joins them with
  captions and music.
- **Product ads with an AI presenter**: the `ugc-ad` skill casts one of ten ready avatars, keeps the same
  face in every shot and lets it show and talk about your product, from shoes to a local café.
- Same account, credits and projects as [AI Reels](https://aireels.co): new images can go straight
  into a reel project.

Every price is shown in credits before anything is spent; a failed generation gives its credits
back.

This repository is the Claude plugin: a connector to the hosted AI Reels Generate MCP server
(`https://aireels.co/mcp/gen`) and three skills that teach Claude to use it. Reels from your photos and
clips from long videos are in the `ai-reels` plugin
([ai-reels/ai-reels-marketplace](https://github.com/ai-reels/ai-reels-marketplace)).

## Install

The plugin brings the connector and three skills: `ai-short` (a whole Short from an idea), `ugc-ad` (a
product ad with an AI presenter) and `ai-reels-generate` (single images, clips and music).

**claude.ai and Claude Desktop**

1. Open *Customize → Plugins* and click *Add → Add marketplace*.
2. Choose *Add from a repository* and enter `ai-reels/ai-reels-generate`.
3. In the *Discover* tab, find *AI Reels Generate* and click *Add*.
4. Sign in with your AI Reels account and click *Allow*.

Skills need *Code execution and file creation* (*Create and edit files* in the newer layout), under
*Settings → Capabilities*.

On a Team or Enterprise plan, an owner decides whether members can add plugins themselves.

**Claude Code**

```bash
claude plugin marketplace add ai-reels/ai-reels-generate
claude plugin install ai-reels-generate@ai-reels-generate-marketplace
```

Start a new session, run `/mcp`, pick `ai-reels-generate` and authenticate. A plugin installed in
Claude Code isn't added to claude.ai; one installed on claude.ai also shows up in Claude Code.

**Check it:** type `/` in a new chat; `ai-short`, `ugc-ad` and `ai-reels-generate` are on the list.

**Without the plugin**

1. *Customize → Connectors → Add → Add custom connector*, URL `https://aireels.co/mcp/gen`. The
   address gives Claude the tools, but not the skills.
2. For the skills, download the ZIPs from the [latest release](https://github.com/ai-reels/ai-reels-generate/releases/latest)
   and upload them in *Customize → Skills*.

Step-by-step guide: https://aireels.co/connect/generate

## Development

```bash
node scripts/validate-skills.mjs                   # frontmatter, names, versions
claude plugin validate ./plugins/ai-reels-generate # plugin manifest
claude plugin validate .                           # marketplace manifest
scripts/version-sync.sh 0.1.1                      # bump the version everywhere
scripts/build-skill-zips.sh                        # dist/*.zip for installs without the plugin
```

Try a local server: `claude mcp add --transport http ai-reels-generate-dev http://localhost:4000/mcp/gen`.

This plugin must never be added to the `ai-reels-marketplace` repository: that one is submitted to
the Claude directory, whose policy excludes AI image and video generation.
