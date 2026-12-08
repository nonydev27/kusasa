# Admin guide

This guide is for course reps and team members who put files on Kusasa. You don't need any technical knowledge.

## Signing in

1. Go to `/admin` on the site (for example `https://your-site/admin`). There is also an **Admin upload** link in the footer.
2. Enter the admin password and press **Enter**.
3. You stay signed in for 12 hours on that device. Press **Sign out** (top right) when you finish, especially on a shared computer.

If the page says *Admin is not configured*, whoever runs the server needs to set the password. See [Getting started](getting-started.md#environment-variables).

## Uploading files

The **Upload** tab has two steps.

### 1. Choose the course

The fastest way is **Quick find**: type the course code, with or without a space (`coe252`, `MATH 152`), and click the course in the list.

Or click a college (CoE, CoS, CHS, CHSS, CABE, CANR), then choose a department and a course.

A gold box then confirms the course you picked and how many files it already has. **Check it is the right course before you publish.**

If the course isn't listed, add it first (see [Adding a course](#adding-a-course)).

### 2. Add the files

- Drag files onto the dashed box, or click the box to choose them. You can add many at once.
- Allowed: **PDF, Word, PowerPoint, Excel, plain text, images (PNG, JPG, WebP) and ZIP**, up to **50 MB per file**.
- Each file gets a row where you can change:
  - **Title**: what students will see. Make it clear, e.g. *COE 252 End of Semester Exam 2023*.
  - **Type**: Past Questions, Solutions, Lecture Notes, Slides, Textbooks or Assignments.
  - **Year**: the year of the exam or material. Leave it empty if you don't know.
- Remove a file you added by mistake with the **×** on its row.

Press **Publish**. When you see *Uploaded N files*, the files are live straight away.

### Let the filename do the work

Kusasa guesses the type and year from the filename, so naming files well saves time:

| Filename contains | Type guessed |
|---|---|
| `sol`, `solution`, `answer`, `marking` | Solutions |
| `slide`, or the file is `.ppt`/`.pptx` | Slides |
| `note`, `lecture`, `handout` | Lecture Notes |
| `assign`, `homework`, `tutorial`, `problem set` | Assignments |
| `book`, `textbook`, `manual` | Textbooks |
| anything else | Past Questions |

A four-digit year in the name (e.g. `2023`) fills the Year box. Years before 1951 are ignored.

Example: `COE252_past_questions_2023.pdf` is guessed as **Past Questions, 2023**.

## Managing published files (Library tab)

- Lists every file, with its course, type, year, size and download count.
- Type in **Filter** to find a file by title, course code or year.
- Click a title to download and check it.
- The bin icon deletes a file permanently, after a confirmation. To fix a wrong title or type, delete the file and upload it again.

## Courses and departments tab

### Adding a course

1. Pick the department.
2. Enter the **Code** (e.g. `COE 252`; capital letters are added for you) and the **Title**.
3. Choose the **Level** (100–600) and **Semester**.
4. Press **Add course**. It appears on the site immediately.

Each course code can only exist once.

### Adding a department

Pick the college, type the department name and press **Add department**.

### Deleting a course

Find it in **All courses** (use Filter) and press the bin icon. **This also deletes every file uploaded to that course.** The confirmation tells you how many.

Departments and colleges can't be deleted from the dashboard. Ask a developer (see [Editing content](editing-content.md)).

## Good practice

- One exam paper per file, so students find exactly what they need.
- Scan pages straight and in order. A clear PDF beats ten phone photos.
- Don't upload anything with students' personal details, such as names or index numbers on marked scripts.
- Don't upload copyrighted textbooks unless you have permission.
