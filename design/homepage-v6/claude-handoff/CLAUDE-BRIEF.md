# Brief for Claude: rebuild the ChildWise homepage mockup (version 5)

This is a review mockup only. Do not change the live site at https://www.childwisesoftware.com unless Adam Grass explicitly approves it.

The source of truth is `homepage-mockup-v5.html` in this folder, plus the images in `img/`. `homepage-mockup-v5.png` is the rendered page. If this brief and the HTML disagree, follow the HTML.

## What Adam asked for

- Everything the site says ChildWise does should speak to deep workflow integration.
- Remove pain-point headlines.
- Keep the tagline as the big headline, on two lines, with the workflow line smaller underneath.
- Keep the existing coloring.
- Because ChildWise is multi-tenant SaaS, keep a visible Sign in that goes to the app login.
- Show that ChildWise is a complete childcare management system: billing, the AI staff assistant, predictive enrollment, and the rest.
- For now, steer away from compliance training.
- Speak to the teacher side: AI-drafted observations for the teacher to review and approve, mapped to state standards, plus parent updates about each child's day.

## Page order, top to bottom

1. Review banner (mockup only; drop it if this becomes the live page)
2. Navigation
3. Hero
4. Four workflow steps
5. "One system for the whole center" feature grid
6. Attendance and scheduling
7. Teacher observations
8. Three supporting cards
9. Closing demo section
10. Footer

## Exact copy

Review banner:
MOCKUP FOR REVIEW · Not live · childwisesoftware.com is unchanged

Navigation, left to right:
- Logo: img/logo.png (wordmark only, transparent background)
- The workflow
- What's included
- Teachers
- Families
- Sign in, linking to https://app.childwisesoftware.com/login
- Button: Book a 15-minute demo, linking to https://calendly.com/adam-childwise/30min

Hero eyebrow:
OUR COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)

Hero headline, exactly two lines:
Line 1, dark: It's more than software.
Line 2, blue: Meet your assistant director.

Smaller line under the headline:
The center's day, in one connected workflow.

Hero paragraph:
Attendance, next week's staff schedule, teacher observations, and family updates move through the same system. Built by a center owner, and used in his own centers.

Hero buttons:
- Book a 15-minute demo → https://calendly.com/adam-childwise/30min
- See the workflow

Hero image, right side: img/schedule-room-week.png

Workflow section heading:
How the work moves through ChildWise

Workflow subheading:
Each step hands off to the next, inside one system.

Step 1, Attendance comes in
Parents submit their children's attendance times, or ChildWise predicts them. There is no data entry for admins.

Step 2, The schedule is built
From those times, ChildWise builds next week's staff schedule, within ratio, qualification, and overtime rules.

Step 3, Teachers review observations
Observations are drafted for the teacher to review and approve, mapped to state standards.

Step 4, Families get the update
Once a teacher approves an observation, families receive an update about their child's day.

Complete-system section, directly after the four steps.

Kicker:
COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)

Heading:
One system for the whole center.

Intro:
The daily workflow sits inside a complete childcare management system, with billing, the AI staff assistant, predictive enrollment, and the rest of the center's records in the same place.

Grid, four columns, three rows, in this order:

1. Billing and invoicing — Automated tuition, subsidy management, and invoicing.
2. AI staff assistant — Staff can ask a question and get an answer in the same system.
3. Predictive enrollment — Forecasts when spots will open, and matches waitlisted families to those openings.
4. Staff scheduling — Builds next week's staff schedule from attendance, within ratio, qualification, and overtime rules.
5. Attendance — Parents submit attendance times, or ChildWise predicts them. No data entry for admins.
6. AI observations — Drafted for the teacher to review and approve, mapped to state standards.
7. Enrollment intake — When a waitlisted family accepts a spot, intake forms, the document checklist, and the start-date timeline go out together.
8. Child and family records — Profiles, medical records, authorized pickups, and family communication.
9. Parent messaging — Messages, daily reports, photos, and emergency alerts, in the app or a browser link.
10. Incident reporting — Digital incident reports with photos and parent notifications.
11. Ratio monitoring — Watches classroom ratios and alerts before a room goes out of ratio.
12. Reports and analytics — Director dashboards, attendance reports, and financial summaries.

Attendance and scheduling section. Text on the left, two phone screenshots on the right: img/parent-usual-hours.png and img/teacher-schedule-mobile.png.

Kicker: ATTENDANCE AND SCHEDULING
Heading: The week's attendance feeds next week's staff schedule.
Body: Parents set usual hours, or change them week by week, in the parent app or a browser link. ChildWise uses those times to build the staff schedule for the week ahead. Directors review and confirm it.
Bullets:
- Zero admin data entry
- Teachers see their rooms and their own week on their phone
- The room schedule and center-wide staff hours can be printed

Teacher section. Screenshot on the left: img/observations-review-drafts.png. Text on the right. Background is the light blue band.

Kicker: FOR TEACHERS
Heading: Observations are drafted, and the teacher decides.
Body: A photo or a quick voice note becomes a draft observation. The teacher reviews it, edits it, and approves it before it is saved or shared. Drafts are mapped to state standards.
Bullets:
- The teacher reviews and approves every draft
- Approved observations can be shared with families
- Families receive updates about each child's day

Three cards:

Enrollment stays in the same system
When a waitlisted family accepts a spot, ChildWise sends the intake form, document checklist, and start-date timeline, and tracks which forms are still missing.

Child and family records
Profiles, authorized pickups, and family communication sit with the attendance, schedule, and observation records.

Parent messaging
Families use the app or a browser link for messages, daily reports, and photos, alongside the updates that follow a teacher's approved observation.

Close, dark band, centered:
See the workflow in your own center.
Book a 15-minute demo with Adam.
Button: Book a 15-minute demo → https://calendly.com/adam-childwise/30min

Footer:
Left: ChildWise · our complete childcare management system (CMS)
Right: Sign in goes to app.childwisesoftware.com/login · Mockup only

## Design

Desktop canvas is 1440px wide. This mockup was not designed for mobile.

Fonts:
- Headings and buttons: Sora, weight 700 for the headline and buttons, 600 for secondary labels
- Body: DM Sans

Colors:
- Page background: #fafcfe
- Ink / dark text and close band: #0D1B2A
- Blue: #1B6CA8
- Teal buttons: #0ABFBC, with dark text #0D1B2A
- Sage bullets: #22C58B
- Light blue panels and alternate section: #F0F7FC
- Step cards: #F0F7FC
- White cards and nav: #fff
- Borders: #e4eef6 or #e6eef5
- Body text: #243447 or #2c3d50
- Muted subtext: #3d4f63

Layout details:
- Side padding is 72px.
- Nav is white, logo height 42px, links 16px, gap 32px.
- Primary buttons are pill-shaped, radius 999px, padding 14px 22px.
- Hero is a two-column grid, 1.28fr for text and 0.72fr for the image, gap 40px, padding 78px 72px 40px.
- Headline is 52px, line-height 1.12, letter-spacing -0.03em. Each sentence is its own block with white-space: nowrap so the headline stays on two lines. Do not let it wrap to three or four lines.
- First headline line is #0D1B2A. Second headline line is #1B6CA8.
- The workflow line under the headline is Sora 600, 24px, #1B6CA8.
- Hero paragraph is 21px.
- Workflow card is white, radius 24px, four equal columns.
- Step numbers are 34px blue circles with white numerals.
- Feature grid is four columns, white cards, radius 16px.
- Screenshots have rounded corners and a soft shadow.
- Phone screenshots are 460px tall.
- Bullet markers are 12px sage circles, not default discs.

## Wording rules

- Call the product "our complete childcare management system (CMS)". Adam wrote "CCMS" once; the mockup uses CMS, which is the standing product wording. Do not switch it unless Adam says to.
- Do not say ChildWise is free.
- Do not use "Founding Partner" or "small group".
- Do not use "only" claims.
- Keep pricing and payment processing off the page.
- Do not add compliance training or staff training sections.
- Do not restore pain-point headlines such as "No more Sunday nights", "Teachers should be watching children", or "Stop doing two jobs".
- Do not say teachers approve the parent updates. The approved wording is that families receive updates about each child's day, and that approved observations can be shared with families.
- Do not change the demo link. It books a 15-minute demo: https://calendly.com/adam-childwise/30min
- Sign in goes to https://app.childwisesoftware.com/login. The marketing site itself is not the login page. childwisesoftware.com/login is a 404.

## How to rebuild it

1. Put homepage-mockup-v5.html and the img/ folder together, with the image paths left as img/...
2. Open the HTML, or render it at 1440px wide.
3. Match homepage-mockup-v5.png.
4. Keep the live website unchanged until Adam approves a change.
