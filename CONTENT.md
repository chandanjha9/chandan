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

- Use 4–5 `points` per project.
- `featured: true` highlights the card. Use it for one project at a time.
- Describe the project by its domain (for example "Hospital management system"), not
  by the client company's name.

## Update a number — `src/data/profile.json`

The six counters are under `"stats"`. Change `value` only, for example `"300+"` to `"400+"`.
Then update the same number anywhere else it appears:

- `src/data/scenes.json` — the scene lines and detail lists (for example "300+ test cases")
- `src/data/experience.json` — your job bullet points

## Add a job — `src/data/experience.json`

Copy the existing block, put the new job **first** in the list, and set
`"current": false` and a real `"to"` date on the old job.

## Skills — `src/data/skills.json`

Each group has a name and a list of `items`. A group with `"learning": true` is shown
with outlined chips and a "Learning" label. Keep anything you haven't used hands-on at
work there.

## Certifications and education — `src/data/certifications.json`

One block per card.

## Contact details, headings, hero text — `src/data/profile.json`

Name, email, phone, LinkedIn, location, button labels and section headings are all here.

## Replace the resume PDF

Put the new file in `public/` named exactly `Chandan_Jha_QA_Engineer.pdf`, replacing the
old one. If you change the file name, also change `"resumeUrl"` in `profile.json`.

## Hide a section

Make its list empty — for example `[]` for all of `projects.json`. The section and its
heading disappear rather than showing up empty.
