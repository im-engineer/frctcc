# Village membership prototype

Use the running Make preview to navigate the prototype. Hindi is the default. The header switches between Hindi and English. All records, amounts, contacts and profiles are illustrative. In-memory changes reset on refresh; do not enter real personal or financial details.

| Handoff area | Preview |
| --- | --- |
| Design system and components | `/#components` |
| Public website | `/`, `/#about`, `/#membership`, `/#schemes`, `/#committee`, `/#contact` |
| Authentication and registration | `/#login`, `/#login/admin`, `/#register` |
| Member dashboard | `/#member/overview` |
| Assistance application | `/#apply` |
| Admin dashboard | `/#admin/overview` |
| Reports and analytics | `/#admin/reports` |
| Responsive screens | Preview the same routes at 1440, 768 and 390 px |

### Interactive walkthrough

1. Register with fictional details and a sample file. Simulate payment failure, then success. A new membership waits for committee approval by default.
2. In the admin demo, open **Membership approvals**, inspect the new member and approve it. Return to the member demo to download the card.
3. From **Assistance applications**, choose a scheme, preview and submit. In the admin demo, change its status and return to the member view to check the timeline.
4. Try filtered reports with CSV export or the browser's Print / Save as PDF dialog.

Shared controls are in `src/app/village/ui.tsx`, sample data is in `src/app/village/data.ts`, and design tokens and responsive styles are in `src/styles/village.css`. The TypeScript app check follows `src/main.tsx` and its imports; archived storefront screens and the Make build wrapper are not part of the browser app’s type-check entry point.

The existing wedding invitation remains at `/wedding`. The handoff is a React prototype and component reference, not a native Figma Design file.
