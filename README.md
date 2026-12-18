# Deepak Rathore — Portfolio

Personal portfolio, live at https://www.deepakrathore.online/

Built with React (Create React App), Sass, and Framer Motion. There is no backend:
all content is in [`src/constants/data.js`](src/constants/data.js).

## Run locally

```bash
npm install
npm start        # http://localhost:3000/
```

## Update content

Edit [`src/constants/data.js`](src/constants/data.js): profile and links, About cards,
experience, open source, education, skills, and projects. Images live in `src/assets/`
and are registered in [`src/constants/images.js`](src/constants/images.js).

## Google Analytics 4

The public measurement ID `G-3V444C5QDG` is configured in [src/analytics.js](src/analytics.js). No additional setup is required for the production domains `www.deepakrathore.online` and `deepakrathore.online`. The app loads the Google tag itself. Adding a second snippet can duplicate page views.

After deployment, choose **Allow analytics** on the published site, open a case study, then check **Reports → Realtime** in [Google Analytics](https://analytics.google.com/). Use **Analytics settings** in the footer to change consent.

To override the ID for a build, set `REACT_APP_GA_MEASUREMENT_ID` in `.env.production.local` on the machine that publishes the site. An explicitly empty value disables analytics. Local previews and disabled builds skip both the prompt and the Google tag.

### Portfolio events

| Interaction | GA4 events | Event parameters |
| --- | --- | --- |
| Sections and scrolling | `section_view`, `scroll_depth` | `section_name`, `percent_scrolled` (25, 50, 75, 90, 100) |
| Projects | `case_study_open`, `project_view` | `project_name`, `link_type` (site or code for project links) |
| Guide and documents | `career_guide_open`, `resume_click`, `reference_click`, `certificate_click` | `section_name`, `certificate_name` |
| Contact | `email_click`, `phone_click`, `linkedin_click`, `github_click`, `email_copy` | `section_name` for links |
| Calendly | `booking_open`, `booking_time_selected`, `booking_completed`, `booking_external` | `booking_source` (hero, desk or contact) |
| Preferences | `theme_change`, `animation_toggle` | `theme_preference`, `playback` |

Mark `booking_completed` as a [key event](https://support.google.com/analytics/answer/13128484?hl=en). Only the embedded calendar can confirm a booking here. External Calendly links, résumé opens and contact clicks measure intent. For breakdowns by project or button, register the corresponding event parameters as [event-scoped custom dimensions](https://support.google.com/analytics/answer/14240153?hl=en).

The portfolio sends curated events after opt-in with advertising features disabled. Keep personal data out of campaign tags. Review [enhanced measurement](https://support.google.com/analytics/answer/9216061?hl=en) in the web stream. Turn off automatic outbound clicks if you want to avoid collecting full destination URLs and automatic scrolls if you only want the custom milestones.

## Deploy

```bash
npm run deploy   # builds and publishes ./build to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch. Source code lives on `main`.
