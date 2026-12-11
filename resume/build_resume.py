"""Build a public resume; optionally include a phone supplied through an environment variable.

Requires reportlab. All durable content lives in content.json. No phone number is
stored in this source tree. See README.md for reproducible build commands.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
)


NAVY = colors.HexColor("#17324F")
INK = colors.HexColor("#202A34")
MUTED = colors.HexColor("#536170")
RULE = colors.HexColor("#C7D2DE")
BODY_SIZE = 11
LEFT_MARGIN = RIGHT_MARGIN = 48


class ResumeCanvas(canvas.Canvas):
    """Use stable PDF identifiers and timestamps for reproducible builds."""

    def __init__(self, *args, **kwargs):
        kwargs["invariant"] = 1
        super().__init__(*args, **kwargs)


def styles():
    base = dict(fontName="Helvetica", fontSize=BODY_SIZE, leading=14.2, textColor=INK)
    return {
        "name": ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=27,
                               leading=31, textColor=NAVY, spaceAfter=4),
        "headline": ParagraphStyle("Headline", fontName="Helvetica", fontSize=12.5,
                                   leading=16, textColor=MUTED, spaceAfter=9),
        "contact": ParagraphStyle("Contact", fontName="Helvetica", fontSize=10.2,
                                  leading=14.1, textColor=NAVY, spaceAfter=2),
        "summary": ParagraphStyle("Summary", **base, spaceBefore=10, spaceAfter=2),
        "section": ParagraphStyle("Section", fontName="Helvetica-Bold", fontSize=11.2,
                                  leading=14, textColor=NAVY, spaceBefore=14,
                                  spaceAfter=5, keepWithNext=True),
        "role": ParagraphStyle("Role", fontName="Helvetica-Bold", fontSize=12,
                               leading=15, textColor=INK, spaceBefore=10,
                               spaceAfter=2, keepWithNext=True),
        "detail": ParagraphStyle("Detail", fontName="Helvetica", fontSize=10.4,
                                 leading=13, textColor=MUTED, spaceAfter=5,
                                 keepWithNext=True),
        "bullet": ParagraphStyle("Bullet", **base, leftIndent=10, firstLineIndent=0,
                                 bulletIndent=0, bulletFontName="Helvetica",
                                 bulletFontSize=10.5, spaceAfter=4),
        "note": ParagraphStyle("Note", fontName="Helvetica-Oblique", fontSize=10.2,
                               leading=13, textColor=MUTED, leftIndent=10,
                               spaceBefore=0, spaceAfter=0),
        "body": ParagraphStyle("Body", **base, spaceAfter=5),
        "compact": ParagraphStyle("Compact", **{**base, "leading": 13.9}, spaceAfter=5),
        "project": ParagraphStyle("Project", fontName="Helvetica-Bold", fontSize=11,
                                  leading=14, textColor=INK, spaceBefore=6,
                                  spaceAfter=2, keepWithNext=True),
    }


def link(label, target):
    return f'<link href="{escape(target, {chr(34): "&quot;"})}">{escape(label)}</link>'


def section(story, title, style):
    story.append(Paragraph(escape(title.upper()), style["section"]))
    story.append(HRFlowable(width="100%", thickness=0.65, color=RULE, spaceAfter=1))


def role(story, item, style):
    heading = Paragraph(escape(item["role"]) + " | " + escape(item["employer"]), style["role"])
    detail = Paragraph(escape(item["dates"]), style["detail"])
    first = Paragraph(escape(item["bullets"][0]), style["bullet"], bulletText="-")
    story.append(KeepTogether([heading, detail, first]))
    for text in item["bullets"][1:]:
        story.append(Paragraph(escape(text), style["bullet"], bulletText="-"))
    if item.get("note"):
        story.append(Paragraph(escape(item["note"]), style["note"]))


def make_resume(content, output, phone=None):
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    style = styles()
    story = []
    contact = content["contact"]
    story.append(Paragraph(escape(content["name"]), style["name"]))
    story.append(Paragraph(escape(content["headline"]), style["headline"]))
    first_contact = [link(contact["email"], "mailto:" + contact["email"]),
                     link(contact["website"], contact["website_url"])]
    if phone:
        first_contact.append(escape(phone))
    story.append(Paragraph(" &nbsp; | &nbsp; ".join(first_contact), style["contact"]))
    story.append(Paragraph(" &nbsp; | &nbsp; ".join([
        link(contact["linkedin"], contact["linkedin_url"]),
        link(contact["github"], contact["github_url"]),
    ]), style["contact"]))
    story.append(Paragraph(escape(content["summary"]), style["summary"]))
    section(story, "Experience", style)
    for item in content["experience"]:
        role(story, item, style)

    story.append(PageBreak())
    section(story, "Earlier experience", style)
    for item in content["earlier_experience"]:
        role(story, item, style)

    section(story, "Technical skills", style)
    for item in content["skills"]:
        story.append(Paragraph("<b>" + escape(item["category"]) + ":</b> "
                               + escape(item["items"]), style["compact"]))

    section(story, "Education", style)
    edu = content["education"]
    story.append(Paragraph("<b>" + escape(edu["degree"]) + "</b>", style["body"]))
    story.append(Paragraph(escape(edu["institution"]) + " | " + escape(edu["date"]),
                           style["body"]))

    section(story, "Selected projects", style)
    for item in content["projects"]:
        story.append(KeepTogether([
            Paragraph(escape(item["name"]), style["project"]),
            Paragraph(escape(item["dates"]), style["detail"]),
            Paragraph(escape(item["description"]), style["compact"]),
        ]))

    section(story, "Credentials and recognition", style)
    for text in content["credentials"]:
        story.append(Paragraph(escape(text), style["compact"]))

    def page_frame(canv, doc):
        canv.saveState()
        width, height = letter
        if doc.page > 1:
            canv.setFillColor(NAVY)
            canv.setFont("Helvetica-Bold", 10)
            canv.drawString(LEFT_MARGIN, height - 34, content["name"])
            canv.setFillColor(MUTED)
            canv.setFont("Helvetica", 9.5)
            canv.drawRightString(width - RIGHT_MARGIN, height - 34, content["headline"])
            canv.setStrokeColor(RULE)
            canv.setLineWidth(0.65)
            canv.line(LEFT_MARGIN, height - 42, width - RIGHT_MARGIN, height - 42)
        canv.setFillColor(MUTED)
        canv.setFont("Helvetica", 9)
        canv.drawString(LEFT_MARGIN, 26, contact["website"])
        canv.drawRightString(width - RIGHT_MARGIN, 26, f"{doc.page} / 2")
        canv.restoreState()

    document = SimpleDocTemplate(
        str(output), pagesize=letter, rightMargin=RIGHT_MARGIN,
        leftMargin=LEFT_MARGIN, topMargin=49, bottomMargin=44,
        title=content["name"] + " - Senior Software Engineer",
        author=content["name"], subject="Professional resume",
        creator="resume/build_resume.py", pageCompression=1,
    )
    document.build(story, onFirstPage=page_frame, onLaterPages=page_frame,
                   canvasmaker=ResumeCanvas)
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--content", type=Path,
                        default=Path(__file__).with_name("content.json"))
    parser.add_argument("--output", type=Path,
                        default=Path(__file__).parents[1] / "assets" / "my-resume.pdf")
    parser.add_argument("--phone-env", metavar="VARIABLE",
                        help="Read a private phone number from this environment variable.")
    args = parser.parse_args()
    phone = None
    if args.phone_env:
        phone = os.environ.get(args.phone_env, "").strip()
        if not phone:
            parser.error("The requested phone environment variable is empty.")
    content = json.loads(args.content.read_text(encoding="utf-8"))
    make_resume(content, args.output, phone)
    print(f"Built {args.output}")


if __name__ == "__main__":
    main()
