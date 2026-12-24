"""Two full-length fictional resumes (same person, same jobs) used to compare our score with other
checkers: test-strong.pdf (results with numbers) and test-weak.pdf (duties, no numbers).
Run: python3 scripts/ats/make-test-resumes.py"""
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'samples', 'ats-check')
pdfmetrics.registerFont(TTFont('Sans', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('SansB', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))

NAME = 'Karthik Menon'
CONTACT = 'karthik.menon@example.com | +91 98450 12345 | Pune, India | linkedin.com/in/karthik-menon-example'
EDU = ['MBA (Marketing), Symbiosis Institute of Business Management, Pune (fictional details), 2021',
       'B.E. Mechanical Engineering, College of Engineering Pune (fictional details), 2018']
SKILLS = 'Product roadmap, Go-to-market strategy, SQL, Power BI, Salesforce, Jira, A/B testing, Stakeholder management, Agile, User research, Excel, Pricing'

STRONG = {
 'summary': 'Product manager with 4 years in B2B SaaS and fintech. Shipped 3 products from zero to launch and grew paid accounts from 120 to 900. Strong in SQL, pricing and go-to-market.',
 'exp': [
  ('Senior Product Manager, LedgerLoop (fictional)', 'Apr 2023 - Present', [
    'Launched an invoicing product for small businesses that reached 900 paid accounts in 14 months.',
    'Raised trial-to-paid conversion from 9% to 16% by rebuilding onboarding after 40 user interviews.',
    'Cut support tickets by 32% by shipping in-app help for the 5 most common payment errors.',
    'Led a team of 8 engineers and 2 designers across 6 quarterly releases, all delivered on time.',
    'Built a Power BI revenue dashboard used by 25 sales and finance staff every week.',
  ]),
  ('Product Manager, FreightKart (fictional)', 'Jun 2021 - Mar 2023', [
    'Grew monthly active shippers from 3,000 to 11,500 with a new quote flow and 12 A/B tests.',
    'Reduced quote time from 4 minutes to 50 seconds by automating rate lookups with SQL.',
    'Won 3 enterprise pilots worth Rs 1.8 crore a year by writing the product part of 7 RFP replies.',
    'Introduced a pricing tier that lifted average revenue per account by 22% in 2 quarters.',
  ]),
  ('Business Analyst Intern, Northwind Retail (fictional)', 'Jan 2021 - May 2021', [
    'Analysed 2 years of sales data for 60 stores and found Rs 45 lakh of slow-moving stock.',
    'Automated a weekly report in Excel, saving the planning team 5 hours every week.',
  ])],
 'extra': ['Certified Scrum Product Owner (CSPO), 2022',
           'Won 1st place among 180 teams in a national product case competition, 2020',
           'Mentored 12 MBA students for product interviews in 2024'],
}
WEAK = {
 'summary': 'Hard-working and passionate team player with excellent communication skills. I am a results-driven professional looking for a challenging role where I can utilize my skills.',
 'exp': [
  ('Senior Product Manager, LedgerLoop (fictional)', 'Apr 2023 - Present', [
    'Responsible for the invoicing product for small businesses.',
    'Worked on onboarding and helped with user interviews.',
    'Responsible for handling support tickets and various payment errors.',
    'Worked with engineers and designers on quarterly releases.',
    'Helped with dashboards for the sales and finance teams.',
  ]),
  ('Product Manager, FreightKart (fictional)', 'Jun 2021 - Mar 2023', [
    'Responsible for the quote flow and was involved in testing.',
    'Duties included looking up rates and working on quotes.',
    'Assisted with enterprise pilots and RFP replies.',
    'Was part of the team that worked on pricing.',
  ]),
  ('Business Analyst Intern, Northwind Retail (fictional)', 'Jan 2021 - May 2021', [
    'Responsible for looking at sales data for stores.',
    'Helped the planning team with a weekly report.',
  ])],
 'extra': ['Scrum certification', 'Participated in a case competition', 'I enjoy helping students'],
}

def build(path, d):
    c = canvas.Canvas(path, pagesize=A4)
    c.setTitle('Karthik Menon - Product Manager - Resume')
    w, h = A4
    x = 50
    y = h - 55
    def line(t, f='Sans', s=9.5, gap=14):
        nonlocal y
        c.setFont(f, s); c.drawString(x, y, t); y -= gap
    def wrap(t, s=9.5, indent=0):
        words, cur = t.split(), ''
        for wd in words:
            if pdfmetrics.stringWidth(cur + ' ' + wd, 'Sans', s) > w - 100 - indent:
                line(cur); cur = wd
            else:
                cur = (cur + ' ' + wd).strip()
        line(cur)
    line(NAME, 'SansB', 18, 20)
    line('Product Manager', 'Sans', 11, 16)
    line(CONTACT, 'Sans', 8.5, 20)
    line('Summary', 'SansB', 11); wrap(d['summary']); y -= 8
    line('Experience', 'SansB', 11)
    for role, dates, bullets in d['exp']:
        line(f'{role}    {dates}', 'SansB', 9.5)
        for b in bullets: wrap('- ' + b)
        y -= 6
    line('Education', 'SansB', 11)
    for e in EDU: line(e)
    y -= 8
    line('Skills', 'SansB', 11); wrap(SKILLS); y -= 8
    line('Certifications and Achievements', 'SansB', 11)
    for e in d['extra']: line('- ' + e)
    c.save()

build(os.path.join(OUT, 'test-strong.pdf'), STRONG)
build(os.path.join(OUT, 'test-weak.pdf'), WEAK)
