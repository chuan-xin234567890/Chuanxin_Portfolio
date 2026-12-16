# Fu Chuanxin — Simple Portfolio

This revision replaces the original design. It uses plain titles, short subtitles, editable descriptions and subtle hover/scroll effects. There is no custom browser-tab logo.

## 1. Open and preview

1. Extract the ZIP using Windows **Extract All**.
2. In VS Code, choose **File → Open Folder** and select the extracted **portfolio** folder.
3. Open Extensions with **Ctrl+Shift+X**. Install **Live Server by Ritwick Dey** if you do not already have it.
4. Right-click **index.html** → **Open with Live Server**.
5. Save changes with **Ctrl+S**. The local preview should refresh.

You can also double-click index.html in File Explorer for a quick preview. There is no npm install, build command, framework or API key.

If replacing the old version, extract this ZIP into a new folder and copy any original photos you already added into its assets folder. The old version's content.js has a different structure; use this revision's content.js for future edits.

## 2. Files to edit

| File | Purpose |
| --- | --- |
| content.js | Almost all text, image paths, project visibility, captions and certificates |
| index.html | Top navigation, section titles, subtitles and contact links |
| styles.css | Colours, spacing, layout and animation |
| script.js | Interactions; normally you do not need to edit it |
| assets/ | Your original photos, project images, posters, letters and certificates |
| CONTENT_NOTES.md | Recommendations for which projects and Micron content to show |
| ASSET_CHECKLIST.md | Image slots, suggested filenames and where they appear |

The palette is Ink Black #001514, Petal Frost #FFE1EA and Golden Sand #C2D076, with mostly white surfaces. Change the colour variables at the top of styles.css to recolour the site.

If the old browser-tab icon is still cached after replacing the files, hard-refresh with Ctrl+F5 or close and reopen the tab. This version requests an empty favicon and contains no logo asset.

## 3. Page behaviour

- The top pane stays visible. Clicking a section moves to it; the current section is highlighted as you scroll.
- Projects use image cards with simple hover movement. View project opens the longer description.
- Skill categories switch between tool lists and examples of how you use them.
- Competitions show one event at a time. Select its name or use the arrows. Each event has its own images.
- TPA and club descriptions remain in place while the captioned photos scroll separately.
- LEAD has three expandable module rows, including OBS under LEAD Challenge.
- Certificates show the first three entries initially. Show all certificates reveals the remaining entries.
- Clicking an uploaded image opens a full-window viewer. Escape or Close returns to the page. A Full screen button appears when supported by the browser.
- Images and document placeholders are clearly distinguished. Empty paths do not impersonate uploaded evidence.

## 4. Add your portrait and project images

Create subfolders named **photos**, **projects** and **certificates** inside assets if needed.

In content.js, find introduction and change:

~~~js
image: "",
~~~

to:

~~~js
image: "assets/photos/portrait.jpg",
~~~

Use the exact filename you saved. The photo belongs on the left of the introduction on a wide screen and above the text on a phone. To adjust cropping, add an object-position rule for the portrait image in styles.css.

Every project also has an image field. For example, put a screenshot of your synth in assets/projects and set its image to:

~~~js
image: "assets/projects/interactive-synth.jpg",
~~~

An accurate, simplified architecture SVG is included for Energy Data Pipeline. The other original project screenshots are not included yet.

## 5. Edit project descriptions

Find the relevant object in the projects list in content.js.

| Field | What to write |
| --- | --- |
| title | Straightforward project name |
| description | A short summary shown on the card |
| tools | Technologies used |
| overview | The problem, objective and context |
| work | Steps or components you worked on |
| contribution | Your personal role, especially for group work |
| reflection | A challenge, decision or thing you learned |
| note | A confidentiality or prototype note when relevant |
| gallery | Optional extra images with captions |
| links | Optional repository, live demo or public report links |
| visible | true shows it; false hides it |

Blank contribution, reflection, note and links are omitted automatically. You do not have to fill every field.

To hide the major project while deciding whether to feature it, change its visible field to false. You can keep an anonymised description without showing client data. OCBC is included as an academic case study, not a claim of employment or a client engagement.

Example extra project image:

~~~js
gallery: [
  { src: "assets/projects/ocbc-overview.jpg", alt: "OCBC academic dashboard", caption: "Dashboard overview" }
],
~~~

Example link:

~~~js
links: [
  { label: "View code", url: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY" }
],
~~~

## 6. Add competition photos and certificates

Each competition has its own gallery list. For both SUSS events, the slots are already arranged as **photo 1, photo 2, certificate**. The NUS event has a single poster slot. Micron has two suggested visual slots.

Change an empty src and edit its caption:

~~~js
{ src: "assets/photos/suss-2026-1.jpg", alt: "Our team at SUSS VAC 2026", caption: "Write a short caption for this photo." },
~~~

Keep kind: "document" for certificates and kind: "poster" for posters so they are contained within the frame rather than cropped. The full-window viewer displays the original image.

There are no actual event photos, certificate scans or original report screenshots in this ZIP. Add your own files to replace the placeholders.

## 7. TPA leadership and captions

The TPA object has one description, two roles and a gallery. Changing photos does not change the description.

The Secretary role has separate fields for a letter image and a PDF:

~~~js
letterImage: "assets/certificates/secretary-letter.jpg",
letterFile: "assets/certificates/secretary-letter.pdf",
~~~

Either can be used independently. The President role displays **Letter of appointment coming soon** until a letterImage or letterFile is supplied.

Add as many gallery objects as you want. Each supports its own caption. Rename captions to the actual event or moment shown in that image.

## 8. LEAD modules and club events

Your three LEAD module titles are included exactly in the content data. Edit description and reflection to add your actual activities and learning. No module images are needed.

The club gallery has six slots: three Open House photos, one orientation photo, one Ecofest photo and one Sports League photo. Its description remains static. The Sports League caption states silver in tug of war and IIT's first place overall.

## 9. Choose your top three certificates

The first three objects in certificates are featured. This draft uses SUSS 2026, SUSS 2025 and the Secretary appointment letter as editable initial choices. Reorder them to change your top three.

There are 17 more individual objects labelled Certificate 04 through Certificate 20. Replace each title and subtitle with your real certificate details. Delete unused objects or add more; the show-all button adapts automatically.

~~~js
{
  title: "Your certificate name",
  subtitle: "Issuer · Year",
  image: "assets/certificates/your-certificate.jpg",
  file: "assets/certificates/your-certificate.pdf"
},
~~~

image enables enlargement. file adds a separate document link and can be a PDF. Use an image in the image field, not a PDF. You can reuse the same certificate image path in the competition gallery and certificate section.

## 10. Editing tips

- Keep quotes, commas and brackets intact. If the cards disappear, check the browser Console for a syntax error.
- Use relative paths such as assets/photos/photo.jpg, not Windows paths such as C:\Users\....
- Use lowercase filenames with hyphens and match capitalisation exactly. GitHub hosting is case-sensitive.
- Keep descriptions in your own voice. Draft prompts such as “add a coursework example here” should be replaced before publishing.
- Fill in actual internship dates, individual project contributions and personal reflections when ready.
- Add only material you want public; keep client information and unnecessary personal identifiers out of published files.

## 11. Publish through GitHub Pages

1. Sign in to GitHub and create a repository named **portfolio**. Use a public repository for a standard GitHub Free Pages setup.
2. Use **Add file → Upload files** (or **uploading an existing file** for an empty repository).
3. Upload the **contents** of the extracted portfolio folder, keeping the assets subfolders. index.html must sit at the repository root, not inside an extra portfolio folder.
4. Commit the files.
5. Go to **Settings → Pages**.
6. Set Source to **Deploy from a branch**, choose **main** and **/(root)**, and save. Use the actual branch containing your files if different.
7. Wait for the deployment to complete, check the **Actions** tab, then use the link displayed in Settings → Pages.

For the account linked in your earlier portfolio and a repository named portfolio, the expected address is:
https://chuan-xin234567890.github.io/portfolio/

This is an expected address, not an already deployed website. No GitHub publishing was performed in this delivery.

Official guidance:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

For repeat updates from VS Code, use **Git: Clone** from Ctrl+Shift+P to clone your repository, edit that clone, then use Source Control to stage, commit and push. GitHub Pages republishes from the selected branch.

## 12. Check before sharing

Open the site locally and check the top navigation, all project buttons, every skill category, competition controls, photo carousels, LEAD expanders and certificate button. Add at least one real image and test enlargement, Escape and Close. Test widths of 375, 768 and 1440 pixels using your browser's device toolbar. Check the reduced-motion setting if you use it.

The source, JavaScript syntax and content structure are checked in this delivery. A visual browser preview has not been verified: this session's browser policy blocked local-file navigation. Run the local preview before publishing.
