# Kusasa documentation

Kusasa is a free academic library for every student on campus. Students search for any college, department or course and download past questions, lecture notes, slides and solutions. Course reps and the team upload files through an admin page.

Kusasa is the first plank of **Sebastian Egeh's agenda for SRC President**.

## Who should read what

| If you are… | Read |
|---|---|
| A course rep or team member uploading files | [Admin guide](admin-guide.md) |
| Editing the manifesto, colleges or course list | [Editing content](editing-content.md) |
| A developer setting up the project | [Getting started](getting-started.md), then [Architecture](architecture.md) |
| Working on how the site looks or moves | [Design system](design-system.md) |
| Working with the database or uploaded files | [Data and storage](data-and-storage.md) |
| Putting the site online | [Deployment](deployment.md) |
| Reviewing the admin login and uploads for safety | [Security](security.md) |
| Something isn't working | [Troubleshooting](troubleshooting.md) |

## The site at a glance

| Page | Address | What it does |
|---|---|---|
| Home | `/` | Headline, search, the six colleges on a sliding track, newest uploads, campaign banner |
| Colleges | `/colleges` | All six colleges with department, course and file counts |
| College | `/c/<college>` | The college's departments on a swipeable row |
| Department | `/c/<college>/<department>` | Courses grouped into one row per level (100, 200, …) |
| Course | `/course/<course>` | Every file for the course, with tabs by type and a download button on each |
| Search | `/search?q=…` | Instant search over courses and files |
| The Agenda | `/agenda` | Sebastian Egeh's manifesto |
| Admin | `/admin` | Upload files and manage courses (password protected) |
| Download | `/api/files/<id>` | Sends the file and counts the download |
