# Free interface parts, with the licence read

159 free projects for building websites, apps and AI products, sorted by the job you have. For each one we read the licence itself, so you know whether it may go inside something you sell.

Read on 2026-12-30:

- **150** may go inside anything you sell, kits and templates included. Keep the notice, and leave out the parts the table names.
- **3** may go inside a finished site or app, also a paid one or one for a client: [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui), [imskyleen/animate-ui](https://github.com/imskyleen/animate-ui). Their licences forbid selling or passing on the components themselves, alone or in a bundle. Keep them out of kits, templates and component packs.
- **1** may go inside if you also tell people how to get the source of its files, changed or not: [vercel/satori](https://github.com/vercel/satori).
- **5** have own or mixed terms, to read before you sell anything with them inside: [ariakit/ariakit](https://github.com/ariakit/ariakit), [greensock/GSAP](https://github.com/greensock/GSAP), [zerostaticthemes/square-ui](https://github.com/zerostaticthemes/square-ui), [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), [anthropics/skills](https://github.com/anthropics/skills).

## Start here

| Your job | Start with | Why |
|---|---|---|
| [Foundations](#foundations) | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | You own the code, coding agents know it well, and most other sets on this page install through its command. |
| [Complete component sets](#complete-component-sets) | [cosscom/ui](https://github.com/cosscom/ui) | One consistent hand, built on Base UI, and used in a real product (Cal.com). |
| [Landing page blocks](#landing-page-blocks) | [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | Its former paid parts became free on 30 September 2026, so the free set now has work that people used to pay for. |
| [Motion, shaders and 3D](#motion-shaders-and-3d) | [motiondivision/motion](https://github.com/motiondivision/motion) | Springs, layout and exit animation in one maintained library. For rankings, see awesome-motion-design-agent-skills. |
| [AI chat and agent screens](#ai-chat-and-agent-screens) | [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) | Chat, tool calls and approvals in one maintained library that works with several back ends. |
| [Screens an agent builds or operates](#screens-an-agent-builds-or-operates) | [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | The most complete open stack for agents inside an existing product, with a pause that waits for a person. |
| [Charts and tables](#charts-and-tables) | [recharts/recharts](https://github.com/recharts/recharts) | The base of shadcn charts, widely known, and enough for most dashboards. |
| [Starters and boilerplates](#starters-and-boilerplates) | [ixartz/SaaS-Boilerplate](https://github.com/ixartz/SaaS-Boilerplate) | Sign-in, teams, roles, database and tests in one Next.js project that is still maintained. |
| [Dashboards and admin](#dashboards-and-admin) | [Kiranism/next-shadcn-dashboard-starter](https://github.com/Kiranism/next-shadcn-dashboard-starter) | Real tables, forms and sign-in in place, so there is less to undo. |
| [Themes, checks and taste](#themes-checks-and-taste) | [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | One file that tells any coding agent what your design is. |

The picks are an editor's choice based on licence, upkeep, scope and fit. We have not tested the projects against each other.

## For coding agents

Read [`parts.json`](./parts.json). Filter on `use` before you copy code into a product that will be sold. `meaningOfUse` says what each value allows and asks for, and `except` names parts under other terms. Copy the project's notice with the code.

## Foundations

You want accessible behaviour and your own look on top.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Components copied into your project, plus the registry format the rest of this page uses | Yes, keep the notice | MIT | 132k | 2026-12-28 |
| [mui/base-ui](https://github.com/mui/base-ui) | Unstyled dialogs, menus and selects. The default base under shadcn/ui since July 2026 | Yes, keep the notice | MIT | 12k | 2026-12-30 |
| [radix-ui/primitives](https://github.com/radix-ui/primitives) | Unstyled primitives with the largest installed base. Choose it for existing Radix projects | Yes, keep the notice | MIT | 20k | 2026-12-28 |
| [vercel-labs/ui](https://github.com/vercel-labs/ui) | Vercel UI SDK: unstyled parts an AI agent can read and operate, with a confirm step for a person. Still beta | Yes, keep the notice | Apache-2.0 | 9.4k | 2026-12-28 |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | React Aria: the deepest handling of keyboard, touch, dates and languages | Yes, keep the notice | Apache-2.0 | 16k | 2026-12-22 |
| [chakra-ui/ark](https://github.com/chakra-ui/ark) | Unstyled parts for React, Vue, Solid and Svelte from one source | Yes, keep the notice | MIT | 5.5k | 2026-12-28 |
| [ariakit/ariakit](https://github.com/ariakit/ariakit) | Accessible parts and well-written examples. Licences differ by folder | Read its terms first | MIT for packages, other terms elsewhere | 8.7k | 2026-12-30 |
| [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | Small unstyled set from the Tailwind team. Little recent change | Yes, keep the notice | MIT | 29k | 2026-04-13 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | The styling layer nearly everything here assumes | Yes, keep the notice | MIT | 99k | 2026-12-09 |
| [shadcn-ui/cn](https://github.com/shadcn-ui/cn) | Merges Tailwind classes and settles conflicts | Yes, keep the notice | MIT | 1.8k | 2026-11-02 |
| [joe-bell/cva](https://github.com/joe-bell/cva) | Typed size and colour variants for one component | Yes, keep the notice | Apache-2.0 | 6.9k | 2026-12-28 |

## Complete component sets

You want a styled set today and will adjust it later.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [cosscom/ui](https://github.com/cosscom/ui) | The design system behind Cal.com, installable part by part | Yes, keep the notice | MIT | 11k | 2026-12-30 |
| [meta/astryx](https://github.com/meta/astryx) | Meta's design system: source you can take over, themes by CSS variable, guidance for agents | Yes, keep the notice | MIT | 38k | 2026-12-30 |
| [heroui-inc/heroui](https://github.com/heroui-inc/heroui) | Polished React set with good defaults | Yes, keep the notice | Apache-2.0 | 32k | 2026-12-30 |
| [mantinedev/mantine](https://github.com/mantinedev/mantine) | Very broad React set with hooks, forms and dates | Yes, keep the notice | MIT | 32k | 2026-12-29 |
| [mui/material-ui](https://github.com/mui/material-ui) | Material Design for React, with the longest record | Yes, keep the notice | MIT | 100k | 2026-12-30 |
| [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | Themeable React system with style props | Yes, keep the notice | MIT | 41k | 2026-12-27 |
| [untitleduico/react](https://github.com/untitleduico/react) | Free half of Untitled UI React. The larger set is paid | Yes, keep the notice | MIT | 2.1k | 2026-12-30 |
| [keenthemes/reui](https://github.com/keenthemes/reui) | More than 1,000 shadcn-style parts and examples | Yes, keep the notice | MIT | 4.8k | 2026-12-07 |
| [irsyadadl/intentui](https://github.com/irsyadadl/intentui) | React Aria behaviour with a shadcn way of working | Yes, keep the notice | MIT | 2.0k | 2026-12-30 |
| [jolbol1/jolly-ui](https://github.com/jolbol1/jolly-ui) | shadcn looks on React Aria behaviour | Yes, keep the notice | MIT | 1.1k | 2026-11-01 |
| [reshaped-ui/reshaped](https://github.com/reshaped-ui/reshaped) | React and Figma parts that match | Yes, keep the notice | MIT | 2.3k | 2026-12-29 |
| [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) | IBM's system, strong on dense business screens | Yes, keep the notice | Apache-2.0 | 9.7k | 2026-12-29 |
| [primer/react](https://github.com/primer/react) | GitHub's own components | Yes, keep the notice | MIT | 4.0k | 2026-12-29 |
| [sadmann7/diceui](https://github.com/sadmann7/diceui) | Harder parts that shadcn/ui leaves out, such as sortable lists and mentions | Yes, keep the notice | MIT | 2.2k | 2026-12-30 |
| [shadcnblocks/kibo](https://github.com/shadcnblocks/kibo) | Larger shadcn parts such as Gantt charts and editors. Little recent change | Yes, keep the notice | MIT | 4.0k | 2026-05-04 |
| [hunvreus/basecoat](https://github.com/hunvreus/basecoat) | The shadcn look without React | Yes, keep the notice | MIT | 4.6k | 2026-12-23 |
| [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | Tailwind class names for whole components, any framework | Yes, keep the notice | MIT | 43k | 2026-12-10 |
| [bergside/flowbite](https://github.com/bergside/flowbite) | Tailwind parts with plain JavaScript | Yes, keep the notice | MIT | 9.4k | 2026-12-30 |
| [Chainlift/liftkit](https://github.com/Chainlift/liftkit) | Spacing and type set by proportion | Yes, keep the notice | Apache-2.0 | 3.3k | 2026-12-29 |
| [ekmas/neobrutalism-components](https://github.com/ekmas/neobrutalism-components) | Thick borders and flat colour | Yes, keep the notice | MIT | 5.7k | 2026-11-25 |
| [kevintngo/looseleaf](https://github.com/kevintngo/looseleaf) | shadcn parts in a hand-drawn style | Yes, keep the notice | MIT | 930 | 2026-11-01 |

## Landing page blocks

You need a hero, prices, features and a footer.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | Animated parts for design engineers, including the former Cult Pro components | Yes, keep the notice | MIT | 8.3k | 2026-10-29 |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | Animated sections and effects. The templates are paid | Yes, keep the notice | MIT | 25k | 2026-12-30 |
| [launch-ui/launch-ui](https://github.com/launch-ui/launch-ui) | A calm landing page set. More blocks are paid | Yes, keep the notice | MIT | 886 | 2026-11-04 |
| [tailark/blocks](https://github.com/tailark/blocks) | Clean marketing blocks. More blocks are paid | Yes, keep the notice | MIT | 2.4k | 2026-07-29 |
| [markmead/hyperui](https://github.com/markmead/hyperui) | Plain Tailwind HTML you can paste anywhere | Yes, keep the notice | MIT | 12k | 2026-12-23 |
| [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts) | Layouts and effects with good variety | Yes, keep the notice | MIT | 4.0k | 2026-12-21 |
| [kokonut-labs/kokonutui](https://github.com/kokonut-labs/kokonutui) | Marketing and AI parts for shadcn projects | Yes, keep the notice | MIT | 2.5k | 2026-12-30 |
| [educlopez/smoothui](https://github.com/educlopez/smoothui) | Small interactions with careful motion | Yes, keep the notice | MIT | 1.2k | 2026-12-29 |
| [anelkabag/bag-ui](https://github.com/anelkabag/bag-ui) | A shadcn registry of page parts | Yes, keep the notice | MIT | 585 | 2026-12-28 |
| [crafter-station/elements](https://github.com/crafter-station/elements) | Blocks that work end to end: sign-in, payments, AI and logos | Yes, keep the notice | MIT | 569 | 2026-12-17 |
| [TailGrids/tailgrids](https://github.com/TailGrids/tailgrids) | Tailwind blocks for React | Yes, keep the notice | MIT | 1.7k | 2026-12-23 |
| [beste-co/beste-ui](https://github.com/beste-co/beste-ui) | Page blocks through the shadcn command | Yes, keep the notice | MIT | 44 | 2026-11-27 |

## Motion, shaders and 3D

Something should move, and the page should stay fast.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [motiondivision/motion](https://github.com/motiondivision/motion) | The main animation library for React | Yes, keep the notice | MIT | 38k | 2026-12-30 |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | Ready-made motion parts built on Motion | Yes, keep the notice | MIT | 7.4k | 2026-09-28 |
| [greensock/GSAP](https://github.com/greensock/GSAP) | Scroll scenes and timelines. Free to use under its own terms, so read them | Read its terms first | GSAP standard licence | 33k | 2026-11-04 |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | Smooth scrolling | Yes, keep the notice | MIT | 18k | 2026-12-29 |
| [paper-design/shaders](https://github.com/paper-design/shaders) | Light shader backgrounds with no dependencies | Yes, keep the notice | Apache-2.0 | 4.3k | 2026-12-18 |
| [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) | Shader effects as components | Yes, keep the notice | MIT | 6.3k | 2026-12-28 |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | Three.js written as React components | Yes, keep the notice | MIT | 35k | 2026-12-03 |
| [pmndrs/drei](https://github.com/pmndrs/drei) | Helpers for React Three Fiber | Yes, keep the notice | MIT | 10k | 2026-12-03 |
| [MengTo/threeui](https://github.com/MengTo/threeui) | 3D interface parts to study and adapt | Yes, keep the notice | MIT, bundled fonts OFL-1.1 | 8.0k | 2026-09-01 |
| [barvian/number-flow](https://github.com/barvian/number-flow) | Numbers that roll to their new value | Yes, keep the notice | MIT | 8.3k | 2026-12-29 |
| [shuding/cobe](https://github.com/shuding/cobe) | A small WebGL globe | Yes, keep the notice | MIT | 6.2k | 2026-12-15 |
| [itshover/itshover](https://github.com/itshover/itshover) | Icons that move on hover | Yes, keep the notice | Apache-2.0 | 2.8k | 2026-12-20 |
| [fand/vfx-js](https://github.com/fand/vfx-js) | WebGL effects on ordinary images and text | Yes, keep the notice | MIT | 1.2k | 2026-11-25 |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | A very large set of animated parts. Not for kits or templates you sell | In a finished site or app, yes. **In a kit or template, no** | MIT + Commons Clause | 56k | 2026-12-29 |
| [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | Canvas and WebGL parts. Not for kits or templates you sell | In a finished site or app, yes. **In a kit or template, no** | MIT + Commons Clause | 6.2k | 2026-12-27 |
| [imskyleen/animate-ui](https://github.com/imskyleen/animate-ui) | Animated shadcn parts. Not for kits or templates you sell | In a finished site or app, yes. **In a kit or template, no** | MIT + Commons Clause | 5.7k | 2026-12-21 |

## AI chat and agent screens

People watch an AI work, check its sources and approve what it does.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) | Chat building blocks with tool calls and inline approvals | Yes, keep the notice | MIT | 14k | 2026-12-30 |
| [vercel/ai](https://github.com/vercel/ai) | AI SDK: streaming, tools and chat state. No styled parts | Yes, keep the notice | Apache-2.0 | 29k | 2026-12-30 |
| [vercel/ai-elements](https://github.com/vercel/ai-elements) | shadcn parts made for the AI SDK: messages, tools, sources, reasoning | Yes, keep the notice | Apache-2.0 | 2.6k | 2026-12-16 |
| [flohoeller/affectui](https://github.com/flohoeller/affectui) | Free half of affectUI: agent plans, tools and approvals. The larger set is paid | Yes, keep the notice | MIT | 3.1k | 2026-12-29 |
| [BoardUI/boardui](https://github.com/BoardUI/boardui) | A React design system for agent interfaces | Yes, keep the notice | MIT | 1.8k | 2026-12-15 |
| [ibelick/prompt-kit](https://github.com/ibelick/prompt-kit) | Prompt box, messages and streaming text | Yes, keep the notice | MIT | 3.2k | 2026-09-28 |
| [elevenlabs/ui](https://github.com/elevenlabs/ui) | Voice screens: waveforms, orbs and conversations | Yes, keep the notice | MIT | 2.5k | 2026-12-11 |
| [evilmartians/agent-prism](https://github.com/evilmartians/agent-prism) | Shows what an agent did, from its trace | Yes, keep the notice | MIT | 416 | 2026-10-08 |
| [vercel/streamdown](https://github.com/vercel/streamdown) | Markdown that stays intact while it streams | Yes, keep the notice | Apache-2.0 | 5.8k | 2026-12-22 |
| [richardgill/llm-ui](https://github.com/richardgill/llm-ui) | Smooth output for text, code and custom blocks from a model | Yes, keep the notice | MIT | 1.8k | 2026-09-29 |
| [lobehub/lobe-ui](https://github.com/lobehub/lobe-ui) | The parts behind LobeChat | Yes, keep the notice | MIT | 2.3k | 2026-12-27 |
| [nazmijavier/uistacks](https://github.com/nazmijavier/uistacks) | Free half of UI Stacks. The larger set is paid | Yes, keep the notice | MIT | 164 | 2026-12-30 |
| [ds-spec/detent-ui](https://github.com/ds-spec/detent-ui) | Prompt boxes, blocks and templates for AI products | Yes, keep the notice | MIT | 155 | 2026-12-24 |
| [cacheplane/threadplane](https://github.com/cacheplane/threadplane) | Chat with threads that survive a restart | Yes, keep the notice | MIT | 167 | 2026-12-30 |
| [deeplethe/solid-glass](https://github.com/deeplethe/solid-glass) | A tactile glass look for AI apps | Yes, keep the notice | MIT | 1.6k | 2026-10-16 |
| [Halaska-Studio/ui](https://github.com/Halaska-Studio/ui) | An AI product kit in a single file | Yes, keep the notice | MIT | 56 | 2026-12-17 |
| [joshkim456/visi](https://github.com/joshkim456/visi) | An expressive face for an agent | Yes, keep the notice | MIT | 419 | 2026-12-23 |
| [kasturibuilds/generative-loaders](https://github.com/kasturibuilds/generative-loaders) | Loading states for generated screens | Yes, keep the notice | MIT | 251 | 2026-11-11 |
| [OvidijusParsiunas/deep-chat](https://github.com/OvidijusParsiunas/deep-chat) | One chat component for any site | Yes, keep the notice | MIT | 3.8k | 2026-12-29 |

## Screens an agent builds or operates

An agent should draw an interface, or use yours.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | Agents inside your React app, with shared state and human approval | Yes, keep the notice | MIT | 39k | 2026-12-30 |
| [ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui) | The protocol between an agent and a screen | Yes, keep the notice | MIT | 24k | 2026-12-30 |
| [a2ui-project/a2ui](https://github.com/a2ui-project/a2ui) | Agents send a layout as data and your app draws it with its own parts | Yes, keep the notice | Apache-2.0 | 21k | 2026-12-29 |
| [thesysdev/openui](https://github.com/thesysdev/openui) | An open format and renderer for generated interfaces | Yes, keep the notice | MIT | 29k | 2026-12-28 |
| [vercel-labs/json-render](https://github.com/vercel-labs/json-render) | Generated screens limited to the parts you allow | Yes, keep the notice | Apache-2.0 | 20k | 2026-12-24 |
| [CopilotKit/OpenIntelligentUI](https://github.com/CopilotKit/OpenIntelligentUI) | Generated interfaces inside an answer | Yes, keep the notice | MIT | 4.6k | 2026-12-19 |
| [modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps) | The official standard for apps inside AI chats (MCP Apps) | Yes, keep the notice | Apache-2.0 and MIT | 3.3k | 2026-12-20 |
| [mcp-use/mcp-use](https://github.com/mcp-use/mcp-use) | A framework for MCP servers and apps | Yes, keep the notice | MIT | 11k | 2026-12-29 |
| [alpic-ai/skybridge](https://github.com/alpic-ai/skybridge) | TypeScript framework for MCP Apps and ChatGPT apps | Yes, keep the notice | MIT | 2.2k | 2026-12-24 |
| [shadcn-labs/mcpcn](https://github.com/shadcn-labs/mcpcn) | shadcn parts for apps inside ChatGPT and Claude | Yes, keep the notice | MIT | 69 | 2026-12-28 |
| [BuilderIO/agent-native](https://github.com/BuilderIO/agent-native) | Apps made to be used by people and agents | Yes, keep the notice | MIT | 7.9k | 2026-12-30 |
| [GoogleChromeLabs/webmcp-tools](https://github.com/GoogleChromeLabs/webmcp-tools) | Chrome's tools and demos for WebMCP, where a page offers actions to an agent | Yes, keep the notice | Apache-2.0 | 850 | 2026-12-29 |
| [agentcathq/webmcp-react](https://github.com/agentcathq/webmcp-react) | React hooks for WebMCP | Yes, keep the notice | MIT | 92 | 2026-12-18 |
| [nekuda-ai/webmcp-kit](https://github.com/nekuda-ai/webmcp-kit) | A coding agent plugin that adds WebMCP to a site | Yes, keep the notice | MIT | 54 | 2026-12-11 |

## Charts and tables

Numbers have to be read and compared.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [recharts/recharts](https://github.com/recharts/recharts) | General React charts | Yes, keep the notice | MIT | 28k | 2026-12-30 |
| [TanStack/table](https://github.com/TanStack/table) | Table logic without a look: sorting, grouping and filters | Yes, keep the notice | MIT | 29k | 2026-12-28 |
| [sadmann7/tablecn](https://github.com/sadmann7/tablecn) | A complete shadcn data table with server filters | Yes, keep the notice | MIT | 6.4k | 2026-12-28 |
| [openstatusHQ/data-table-filters](https://github.com/openstatusHQ/data-table-filters) | Fast filters for large tables and logs | Yes, keep the notice | MIT | 2.3k | 2026-12-29 |
| [bklit/bklit-ui](https://github.com/bklit/bklit-ui) | Good-looking charts through the shadcn command | Yes, keep the notice. **Not** Bklit Studio (`packages/studio`) | MIT, Studio is proprietary | 2.3k | 2026-12-25 |
| [petyosi/react-virtuoso](https://github.com/petyosi/react-virtuoso) | Lists with thousands of rows | Yes, keep the notice | MIT | 6.5k | 2026-12-26 |
| [f5/unovis](https://github.com/f5/unovis) | Charts for React, Angular, Svelte and Vue | Yes, keep the notice | Apache-2.0 | 2.9k | 2026-12-29 |
| [perspective-dev/perspective](https://github.com/perspective-dev/perspective) | Very large and live data | Yes, keep the notice | Apache-2.0 | 12k | 2026-12-29 |
| [benjitaylor/liveline](https://github.com/benjitaylor/liveline) | One live line chart, done well | Yes, keep the notice | MIT | 1.1k | 2026-06-07 |
| [doddiskula/gauge-ui](https://github.com/doddiskula/gauge-ui) | Gauges in SVG | Yes, keep the notice | MIT | 204 | 2026-11-23 |
| [tremorlabs/tremor](https://github.com/tremorlabs/tremor) | Dashboard parts. Little recent change | Yes, keep the notice | Apache-2.0 | 3.8k | 2025-10-10 |

## Starters and boilerplates

You want sign-in, data and payments running on day one.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [ixartz/SaaS-Boilerplate](https://github.com/ixartz/SaaS-Boilerplate) | Next.js, Tailwind and shadcn/ui with teams and roles | Yes, keep the notice | MIT | 7.5k | 2026-08-21 |
| [wasp-lang/open-saas](https://github.com/wasp-lang/open-saas) | Free SaaS starter with sign-in, payments and an admin area, on Wasp | Yes, keep the notice | MIT | 17k | 2026-12-29 |
| [vercel/chatbot](https://github.com/vercel/chatbot) | Vercel's full AI chat app. Start here for a chat product | Yes, keep the notice | Apache-2.0 | 21k | 2026-11-03 |
| [AmanVarshney01/create-better-t-stack](https://github.com/AmanVarshney01/create-better-t-stack) | Choose each layer and get a typed project | Yes, keep the notice | MIT | 5.9k | 2026-12-27 |
| [LubomirGeorgiev/cloudflare-workers-nextjs-saas-template](https://github.com/LubomirGeorgiev/cloudflare-workers-nextjs-saas-template) | Next.js SaaS on Cloudflare Workers | Yes, keep the notice | MIT | 801 | 2026-12-29 |
| [FlareStarter/flarestarter](https://github.com/FlareStarter/flarestarter) | TanStack Start SaaS on Cloudflare | Yes, keep the notice | Apache-2.0 | 477 | 2026-08-07 |
| [velobase/ai-saas-kit](https://github.com/velobase/ai-saas-kit) | Usage and billing for an AI product | Yes, keep the notice | MIT | 617 | 2026-12-29 |
| [imbhargav5/nextbase-nextjs-supabase-starter](https://github.com/imbhargav5/nextbase-nextjs-supabase-starter) | Next.js with Supabase | Yes, keep the notice | MIT | 831 | 2026-10-02 |
| [makerkit/nextjs-saas-starter-kit-lite](https://github.com/makerkit/nextjs-saas-starter-kit-lite) | Free, smaller version of the paid Makerkit | Yes, keep the notice | MIT | 468 | 2026-10-15 |
| [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate) | Next.js with testing and checks set up | Yes, keep the notice | MIT | 13k | 2026-12-29 |
| [Blazity/next-enterprise](https://github.com/Blazity/next-enterprise) | Next.js for larger teams | Yes, keep the notice | MIT | 7.5k | 2026-12-29 |
| [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit) | Multi-tenant React on Bun and tRPC | Yes, keep the notice | MIT | 24k | 2026-12-30 |
| [epicweb-dev/epic-stack](https://github.com/epicweb-dev/epic-stack) | Opinionated full-stack app with strong tests | Yes, keep the notice | MIT | 5.6k | 2026-12-29 |
| [saasyland/saasyland.com](https://github.com/saasyland/saasyland.com) | TanStack Start with sign-in and a database | Yes, keep the notice. **Not** its texts, artwork and logos | MIT for the code | 450 | 2026-12-29 |
| [darkroomengineering/satus](https://github.com/darkroomengineering/satus) | A studio's starter for animated, content-led sites | Yes, keep the notice | MIT | 1.0k | 2026-12-22 |
| [vercel/next-forge](https://github.com/vercel/next-forge) | Large monorepo starter. Little recent change | Yes, keep the notice | MIT | 7.8k | 2026-05-28 |
| [nextjs/saas-starter](https://github.com/nextjs/saas-starter) | Small example with Stripe. Little recent change | Yes, keep the notice | MIT | 16k | 2025-12-11 |
| [t3-oss/create-t3-app](https://github.com/t3-oss/create-t3-app) | Typed Next.js starter. Little recent change | Yes, keep the notice | MIT | 29k | 2025-12-13 |

## Dashboards and admin

You are building the signed-in side.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [Kiranism/next-shadcn-dashboard-starter](https://github.com/Kiranism/next-shadcn-dashboard-starter) | Next.js admin with tables, forms and sign-in | Yes, keep the notice | MIT | 7.4k | 2026-12-20 |
| [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) | Clean Vite admin with many pages | Yes, keep the notice | MIT | 17k | 2026-12-30 |
| [arhamkhnz/next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) | Next.js admin with several layouts | Yes, keep the notice | MIT | 3.4k | 2026-12-30 |
| [TailAdmin/free-nextjs-admin-dashboard](https://github.com/TailAdmin/free-nextjs-admin-dashboard) | Free half of TailAdmin | Yes, keep the notice | MIT | 2.6k | 2026-12-23 |
| [shadcnstore/shadcn-dashboard-landing-template](https://github.com/shadcnstore/shadcn-dashboard-landing-template) | Admin and landing page together | Yes, keep the notice | MIT | 1.3k | 2026-12-02 |
| [ln-dev7/circle](https://github.com/ln-dev7/circle) | A project board in the style of Linear | Yes, keep the notice | MIT | 4.8k | 2026-12-20 |
| [nellavio/nellavio](https://github.com/nellavio/nellavio) | Next.js admin with roles and languages | Yes, keep the notice | MIT | 514 | 2026-11-26 |
| [zerostaticthemes/square-ui](https://github.com/zerostaticthemes/square-ui) | Whole app layouts. Has its own licence, so read it | Read its terms first | ln-dev UI License | 6.2k | 2026-09-15 |

## Single parts done well

You need one thing and want the best version of it.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [emilkowalski/sonner](https://github.com/emilkowalski/sonner) | Toasts | Yes, keep the notice | MIT | 14k | 2026-12-21 |
| [dip/cmdk](https://github.com/dip/cmdk) | Command menu | Yes, keep the notice | MIT | 14k | 2025-10-29 |
| [guilhermerodz/input-otp](https://github.com/guilhermerodz/input-otp) | One-time code input | Yes, keep the notice | MIT | 3.4k | 2026-09-10 |
| [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) | Drag and drop | Yes, keep the notice | MIT | 18k | 2026-12-18 |
| [pacocoursey/next-themes](https://github.com/pacocoursey/next-themes) | Dark mode without a flash | Yes, keep the notice | MIT | 6.4k | 2025-05-31 |
| [resend/react-email](https://github.com/resend/react-email) | Emails written in React | Yes, keep the notice | MIT | 20k | 2026-12-29 |
| [arikchakma/maily.to](https://github.com/arikchakma/maily.to) | An email editor for your users | Yes, keep the notice | MIT | 4.1k | 2026-12-25 |
| [udecode/plate](https://github.com/udecode/plate) | Rich text editor with AI and shadcn/ui | Yes, keep the notice. **Not** its commercial Pro and Business parts | MIT, some parts commercial | 17k | 2026-12-30 |
| [better-auth-ui/better-auth-ui](https://github.com/better-auth-ui/better-auth-ui) | Sign-in screens for Better Auth | Yes, keep the notice | MIT | 1.7k | 2026-12-28 |
| [shadcn-labs/form-builder](https://github.com/shadcn-labs/form-builder) | Builds shadcn forms | Yes, keep the notice | MIT | 2.7k | 2026-12-23 |
| [shadcn-labs/pdfcn](https://github.com/shadcn-labs/pdfcn) | PDF documents from components | Yes, keep the notice | MIT | 3.3k | 2026-12-30 |
| [Remocn/remocn](https://github.com/Remocn/remocn) | Video scenes for Remotion | Yes, keep the notice | MIT, Remotion has its own licence | 2.4k | 2026-12-29 |
| [shadcn-labs/snapcn](https://github.com/shadcn-labs/snapcn) | Product demo videos for Remotion | Yes, keep the notice | MIT | 823 | 2026-12-28 |
| [evilrabbit/lifeline](https://github.com/evilrabbit/lifeline) | A timeline | Yes, keep the notice | MIT | 557 | 2026-12-17 |
| [shikijs/shiki](https://github.com/shikijs/shiki) | Code highlighting | Yes, keep the notice | MIT | 14k | 2026-12-29 |
| [vercel/satori](https://github.com/vercel/satori) | Share images from HTML and CSS | Yes, and offer the source of its files, changed or not | MPL-2.0 | 14k | 2026-12-29 |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | Icons, the shadcn default | Yes, keep the notice | ISC, some icons MIT | 27k | 2026-12-30 |
| [tabler/tabler-icons](https://github.com/tabler/tabler-icons) | A very large outline icon set | Yes, keep the notice | MIT | 23k | 2026-12-29 |
| [phosphor-icons/react](https://github.com/phosphor-icons/react) | Icons in six weights | Yes, keep the notice | MIT | 1.8k | 2026-01-06 |

## Themes, checks and taste

A coding agent builds the page and it should still look like yours.

| Project | Good for | Inside something you sell? | Licence | Stars | Last change |
|---|---|---|---|---|---|
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | A file format for colours, type and rules that agents read | Yes, keep the notice | Apache-2.0 | 30k | 2026-12-09 |
| [shadcn-ui/lint](https://github.com/shadcn-ui/lint) | Checks Tailwind code against your design rules | Yes, keep the notice | MIT | 3.9k | 2026-11-02 |
| [jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn) | Visual theme editor for shadcn/ui | Yes, keep the notice | Apache-2.0 | 11k | 2026-09-03 |
| [mehdibha/dotUI](https://github.com/mehdibha/dotUI) | Build a design system and hand it to an agent | Yes, keep the notice | MIT | 1.4k | 2026-10-30 |
| [marvkr/better-design](https://github.com/marvkr/better-design) | Design guidance over MCP, with a registry | Yes, keep the notice | MIT | 649 | 2026-12-09 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Finds generic AI design habits and fixes them | Yes, keep the notice | Apache-2.0 | 134k | 2026-12-29 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Motion and interface craft for agents | Yes, keep the notice | MIT | 69k | 2026-12-26 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Vercel's interface guidelines as skills | Read its terms first | no licence file at the root | 37k | 2026-12-11 |
| [anthropics/skills](https://github.com/anthropics/skills) | Anthropic's skills, including frontend design. Licences differ by skill | Read its terms first | differs by skill | 214k | 2026-12-22 |
| [birobirobiro/awesome-shadcn-ui](https://github.com/birobirobiro/awesome-shadcn-ui) | The long list, when this one is too short | Yes, keep the notice | MIT | 21k | 2026-12-30 |

## Stopped

Archived by their owners. The code still works, nobody maintains it.

- [tambo-ai/tambo](https://github.com/tambo-ai/tambo): Generative UI for React
- [assistant-ui/tool-ui](https://github.com/assistant-ui/tool-ui): Parts for tool results
- [vercel/commerce](https://github.com/vercel/commerce): Next.js shop template

## What changed in 2026

- [Tailwind Plus is closed to new customers](https://tailwindcss.com/blog/tailwind-is-joining-shopify) since Tailwind Labs joined Shopify on 9 September. Tailwind CSS stays free.
- [Cult Pro stopped selling on 30 September](https://pro.cult-ui.com) and made its 58 paid components free.
- shadcn/ui moved its default base from Radix to [Base UI](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) in July.

## Keep it current

`node parts/build.mjs` reads every licence file again and rewrites this page. It stops when a project has been archived. It also stops when the README or a licence file of a project we read by hand has changed, so an old decision never gets a new date, and when a project has a second licence file that nobody has read. GSAP keeps its terms on its own website, which the script does not read. Add a project in [`picks.json`](./picks.json) with one line on what it is good for.

This is a reading of public licence files and no legal advice. We read the licence at the root of each project. Where that was not enough, we also read the README or the other licence files, and `parts.json` says so. Single folders, fonts and pictures can have other terms, and licences change, so check before you ship.
