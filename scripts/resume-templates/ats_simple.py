"""Builds the two table-free, one-column Word resume templates on /cv-templates (1 Jan 2027).
Run: python3 scripts/resume-templates/ats_simple.py   Then: npx tsx scripts/resume-templates/score-ats-simple.ts
Every line is a made-up example or a gap to fill, and says so at the top of the file's first bullet."""
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = 'public/downloads/resume-templates/'

def build(path, name, headline, contact, sections):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin = s.right_margin = Cm(1.9)
    s.top_margin = s.bottom_margin = Cm(1.6)
    n = d.styles['Normal']; n.font.name = 'Calibri'; n.font.size = Pt(10.5)
    n.element.rPr.rFonts.set(qn('w:eastAsia'), 'Calibri')
    n.paragraph_format.space_after = Pt(1); n.paragraph_format.line_spacing = 1.05
    h = d.styles['Heading 2']; h.font.name = 'Calibri'; h.font.size = Pt(11.5); h.font.bold = True
    h.element.rPr.rFonts.set(qn('w:ascii'), 'Calibri'); h.element.rPr.rFonts.set(qn('w:hAnsi'), 'Calibri')
    h.font.color.rgb = RGBColor(0x14, 0x14, 0x14)
    h.paragraph_format.space_before = Pt(9); h.paragraph_format.space_after = Pt(3)
    b = d.styles['List Bullet']; b.font.name = 'Calibri'; b.paragraph_format.space_after = Pt(1)
    def rule(p):
        pr = p._p.get_or_add_pPr(); bd = OxmlElement('w:pBdr'); e = OxmlElement('w:bottom')
        for k, v in (('val', 'single'), ('sz', '6'), ('space', '1'), ('color', '999999')): e.set(qn('w:' + k), v)
        bd.append(e); pr.append(bd)
    p = d.add_paragraph(); r = p.add_run(name); r.bold = True; r.font.size = Pt(18); p.paragraph_format.space_after = Pt(0)
    p = d.add_paragraph(); p.add_run(headline)
    p = d.add_paragraph(); p.add_run(contact)
    p = d.add_paragraph(); r = p.add_run('Example content, all made up: replace every line below with your own, then delete this line.'); r.italic = True; r.font.size = Pt(9)
    for title, items in sections:
        rule(d.add_paragraph(title, style='Heading 2'))
        for it in items:
            if isinstance(it, tuple):
                p = d.add_paragraph(); p.paragraph_format.space_before = Pt(3)
                p.paragraph_format.tab_stops.add_tab_stop(Cm(17.2), WD_TAB_ALIGNMENT.RIGHT)
                p.add_run(it[0]).bold = True; p.add_run('\t' + it[1])
            elif it.startswith('- '): d.add_paragraph(it[2:], style='List Bullet')
            else: d.add_paragraph(it)
    d.core_properties.title = 'Resume template'; d.core_properties.author = 'Auto Interview AI'
    d.core_properties.comments = 'Example content is made up. Replace every line.'
    d.save(OUT + path)

build('ats-friendly-resume-template.docx', 'Priya Nair', 'Data Analyst | Retail and e-commerce reporting',
 'Bengaluru | +91 98765 43210 | priya.nair@example.com | linkedin.com/in/your-name', [
 ('Summary', ['Data analyst with 4 years in retail reporting. Builds SQL and Power BI reports that store teams use each week. Looking for a product analytics role.']),
 ('Experience', [
  ('Data Analyst, Sample Retail Pvt Ltd, Bengaluru', 'Jun 2024 to Present'),
  '- Cut the weekly sales report from 6 hours to 40 minutes by rebuilding 14 spreadsheets as one SQL model.',
  '- Found that 3 of 22 stores caused 41% of stock-outs; the new reorder rule reduced stock-outs by 18% in 4 months.',
  '- Built a Power BI dashboard used by 60 store managers, replacing 5 separate email reports.',
  '- Trained 8 analysts to write their own SQL queries, which halved ad hoc requests to the team.',
  ('Junior Data Analyst, Example Logistics Ltd, Pune', 'Jul 2022 to May 2024'),
  '- Tracked delivery times for 9,000 orders a month and flagged 2 routes that caused 30% of delays.',
  '- Automated a monthly data check in Python, which removed about 200 manual corrections a month.',
  '- Presented monthly findings to 4 regional managers and agreed 1 action with an owner each time.']),
 ('Projects', [
  ('Customer repeat-purchase study', '2025'),
  '- Analysed 2 years of orders in SQL and showed that a second purchase within 30 days doubled yearly spend.']),
 ('Education', [('B.Tech, Computer Science, Sample Institute of Technology', '2018 to 2022'), 'CGPA 8.1 out of 10']),
 ('Skills', ['SQL, Python, Power BI, Excel, Tableau, A/B testing, data modelling, stakeholder reporting']),
 ('Certifications', ['[Certificate name, issuer, year: only ones you hold]'])])

build('ats-friendly-resume-format-fresher.docx', 'Arjun Mehta', 'Final-year B.Com student | Looking for a finance analyst role',
 'Pune | +91 98765 43211 | arjun.mehta@example.com | linkedin.com/in/your-name', [
 ('Education', [
  ('B.Com, Sample College of Commerce, Pune', '2024 to 2027'), 'CGPA 8.4 out of 10',
  ('Class XII, CBSE, Sample School, Pune', '2024'), '91%']),
 ('Internships', [
  ('Finance Intern, Example Foods Pvt Ltd, Pune', 'May 2026 to Jul 2026'),
  '- Matched 1,200 vendor invoices to payments and found 37 mismatches worth 2.1 lakh rupees.',
  '- Built an Excel tracker for 45 vendors, which cut the monthly follow-up list from 3 days to 1 day.',
  '- Prepared 6 weekly cash reports for the finance manager.']),
 ('Projects', [
  ('Ratio study of 5 listed FMCG companies', '2026'),
  '- Compared 5 years of annual reports and presented 3 findings to a class of 60.',
  ('College fest budget', '2025'),
  '- Planned a budget of 4 lakh rupees across 9 teams and closed 6% under it.']),
 ('Positions of Responsibility', [
  ('Treasurer, Commerce Club', '2025 to 2026'),
  '- Managed fees from 180 members and published the accounts each quarter.']),
 ('Skills', ['Excel (pivot tables, lookups), Tally, PowerPoint, basic SQL, financial statements, English, Hindi, Marathi']),
 ('Achievements', ['- Won 2nd place of 34 teams in a city case competition, 2026.'])])
