# Resume source

Edit `content.json` and rebuild the PDF with Python 3 and ReportLab 4.4.9:

```powershell
python -m pip install reportlab==4.4.9
python resume/build_resume.py --output assets/my-resume.pdf
```

The public content and default build exclude a phone number. A private application
copy can read a phone number from a local environment variable without adding it
to the source files:

```powershell
python resume/build_resume.py --output C:/private/resume-application.pdf --phone-env RESUME_PHONE
```

Set that variable privately in your local session before running the command. Keep
the application copy outside the repository. The public PDF is designed for two
US Letter pages, using standard PDF fonts and selectable text in a single column.

After content changes, render and inspect both pages, confirm the document remains
two pages, and check the contact links before publishing.
