# Editing the site's content

All of the text on the site lives in a few files in the `src/data/` folder. You never
need to touch code to change wording, numbers, jobs or projects. Edit the file, save,
commit, and the site updates on the next deploy.

The files are JSON. Three rules keep JSON valid:

1. Text goes inside "double quotes".
2. Items in a list are separated by commas, **with no comma after the last item**.
3. Every `{` and `[` needs its matching `}` and `]`.

If the site fails to build after an edit, it is almost always a missing or extra comma.
Paste the file into https://jsonlint.com to find the line.

---

## The resume is the source of truth

Everything on the site must match the resume PDF in `public/Chandan_Jha_QA_Engineer.pdf`:
every number, date, project, skill and certification. When you update the resume:

1. Replace the PDF in `public/` (keep the file name).
2. Go through the files below and make them say what the resume says.
3. Leave percentage-improvement claims ("…by 20%") off the site, even when the resume
   has them.

Numbers appear in more than one file. After changing one, search the `src/data/` folder
for the old value (for example `150+`) to catch the other places.

## Add a project — `src/data/projects.json`

Copy an existing project block, paste it after the last one (put a comma between the
two blocks) and change the values:

```json
{
  "title": "Name of the project",
  "from": "Mar 2027",
  "to": "Present",
  "platform": "Web",
  "tags": ["Manual Testing", "API Testing"],
  "points": [
    "First thing you did.",
    "Second thing you did."
  ],
  "featured": false
}
```

- Copy the bullet points from the resume.
- `platform` can be left as `""` if the resume doesn't say; it is then not shown.
- `featured: true` highlights the card. Use it for one project at a time.
- Describe the project by its domain (for example "Hospital management system"), not
  by the client company's name.

## Update a number — `src/data/profile.json`

The counters are under `"stats"`. Change `value`, for example `"150+"` to `"200+"`, and
`label` if the wording changes. Then update the same number anywhere else it appears:

- `src/data/scenes.json` — the scene lines and detail lists (for example "100+ test cases")
- `src/data/experience.json` — your job bullet points

## Add a job — `src/data/experience.json`

Copy the existing block, put the new job **first** in the list, and set
`"current": false` and a real `"to"` date on the old job.

## Skills — `src/data/skills.json`

Each group has a name and a list of `items`. A group with `"learning": true` is shown
with outlined chips and a "Learning" label. Keep anything you haven't used hands-on at
work there.

## Certifications and education — `src/data/certifications.json`

One block per card. `"kind"` is `"Certification"` or `"Education"`. `featured: true`
gives a card extra prominence (used for GenAI & AI Agents for QA Automation).

## Contact details, headings, hero text — `src/data/profile.json`

Name, email, phone, LinkedIn, location, button labels and section headings are all here.

## Replace the resume PDF

Put the new file in `public/` named exactly `Chandan_Jha_QA_Engineer.pdf`, replacing the
old one. If you change the file name, also change `"resumeUrl"` in `profile.json`.

## Hide a section

Make its list empty — for example `[]` for all of `projects.json`. The section and its
heading disappear rather than showing up empty.
