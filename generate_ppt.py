#!/usr/bin/env python3
"""Generate a 15-slide PPT for RealRWA class presentation."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ── colour palette ──
BG_DARK  = RGBColor(0x0A, 0x0E, 0x1A)
BG_CARD  = RGBColor(0x0F, 0x15, 0x25)
ACCENT   = RGBColor(0x5E, 0xEA, 0xD4)
ACCENT_D = RGBColor(0x0D, 0x94, 0x88)
GOLD     = RGBColor(0xFB, 0xBF, 0x24)
WHITE    = RGBColor(0xE8, 0xED, 0xF5)
GRAY     = RGBColor(0x9C, 0xA3, 0xAF)
DIMGRAY  = RGBColor(0x6B, 0x72, 0x80)
RED      = RGBColor(0xEF, 0x44, 0x44)

prs = Presentation()
prs.slide_width  = Inches(13.333)
prs.slide_height = Inches(7.5)

W = prs.slide_width
H = prs.slide_height

# ── helpers ──
def add_bg(slide, color=BG_DARK):
    """Fill slide background."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color

def rect(slide, l, t, w, h, fill=BG_CARD, border=None, radius=None):
    """Add a rounded rectangle."""
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, l, t, w, h)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    if border:
        shape.line.color.rgb = border
        shape.line.width = Pt(1)
    else:
        shape.line.fill.background()
    return shape

def txt(slide, l, t, w, h, text, size=18, color=WHITE, bold=False, align=PP_ALIGN.LEFT, font_name="Segoe UI"):
    """Add a text box."""
    box = slide.shapes.add_textbox(l, t, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.font.name = font_name
    p.alignment = align
    return box

def bullets(slide, l, t, w, h, items, size=16, color=GRAY, spacing=Pt(8)):
    """Add bullet list."""
    box = slide.shapes.add_textbox(l, t, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = item
        p.font.size = Pt(size)
        p.font.color.rgb = color
        p.font.name = "Segoe UI"
        p.space_after = spacing
        p.level = 0
    return box

def accent_line(slide, l, t, w):
    """Draw accent line."""
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, l, t, w, Pt(3))
    shape.fill.solid()
    shape.fill.fore_color.rgb = ACCENT
    shape.line.fill.background()
    return shape

# ══════════════════════════════════════════════════════════════
# SLIDE 1 — Cover
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])  # blank
add_bg(sl)
accent_line(sl, Inches(1), Inches(2.8), Inches(4))
txt(sl, Inches(1), Inches(0.6), Inches(11), Inches(0.8),
    "RealRWA", size=48, color=ACCENT, bold=True)
txt(sl, Inches(1), Inches(1.5), Inches(11), Inches(0.6),
    "Tokenized Real Estate Investment Platform", size=28, color=WHITE)
txt(sl, Inches(1), Inches(3.1), Inches(11), Inches(0.5),
    "Real World Asset (RWA) Tokenization — Prototype Demo", size=18, color=GRAY)
txt(sl, Inches(1), Inches(4.0), Inches(11), Inches(0.5),
    "2026.06 — Blockchain & Fintech Application Design Workshop", size=16, color=DIMGRAY)
rect(sl, Inches(1), Inches(5.5), Inches(4), Inches(1.2), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(1.2), Inches(5.7), Inches(3.6), Inches(0.8),
    "Team: Group 1\nJune 8, 2026", size=14, color=GRAY)

# ══════════════════════════════════════════════════════════════
# SLIDE 2 — Agenda
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(4), Inches(0.6),
    "Agenda", size=32, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(3))

agenda = [
    "1.  What is RWA Tokenization?",
    "2.  Project Overview & Motivation",
    "3.  Architecture (Frontend, Data, Smart Contract)",
    "4.  Demo Walkthrough — 5 Core Features",
    "5.  Compliance & Risk Dashboard",
    "6.  Tokenomics & Business Model",
    "7.  Technical Implementation",
    "8.  Future Roadmap & Scaling",
    "9.  Conclusion / Q&A",
]
bullets(sl, Inches(0.8), Inches(1.6), Inches(6), Inches(5), agenda, size=18, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 3 — What is RWA Tokenization
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(6), Inches(0.6),
    "What is RWA Tokenization?", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))
bullets(sl, Inches(0.8), Inches(1.5), Inches(7), Inches(5.5), [
    "Real World Assets (RWA) = physical/financial assets (real estate, bonds, commodities)",
    "Tokenization = issuing blockchain tokens that represent ownership of an RWA",
    "Each token = fractional share in a Special Purpose Vehicle (SPV) that holds the asset",
    "Benefits:",
    "    • Fractional ownership — invest with as little as $50",
    "    • Global liquidity — 24/7 secondary trading",
    "    • Transparency — all transactions on-chain, verifiable",
    "    • Programmability — automated rent distribution via smart contracts",
    "Market size: RWA tokenization projected to reach $16T by 2030 (McKinsey, 2025)",
], size=15, color=WHITE)

# Side panel
rect(sl, Inches(8.5), Inches(1.5), Inches(4), Inches(5), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(8.8), Inches(1.7), Inches(3.5), Inches(0.5),
    "💡 Key Insight", size=18, color=ACCENT, bold=True)
txt(sl, Inches(8.8), Inches(2.3), Inches(3.5), Inches(3.5),
    "Tokenization turns illiquid real estate into liquid, divisible digital assets — "
    "democratizing access to institutional-grade property investments.", size=14, color=GRAY)

# ══════════════════════════════════════════════════════════════
# SLIDE 4 — Project Overview
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(6), Inches(0.6),
    "Project Overview", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

col1 = [
    "RealRWA is an educational prototype demonstrating",
    "end-to-end tokenized real estate investment.",
]
col2 = [
    "Built with: Vanilla JS, CSS3, HTML5 (frontend)",
    "                    Node.js + Express (API server)",
    "                    Mock data layer (Phase 1 → JSON API in Phase 2)",
]
bullets(sl, Inches(0.8), Inches(1.5), Inches(5.5), Inches(3), col1, size=16, color=WHITE)
bullets(sl, Inches(0.8), Inches(3.5), Inches(5.5), Inches(2), col2, size=14, color=GRAY)

rect(sl, Inches(7.2), Inches(1.5), Inches(5.3), Inches(5.2), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(7.4), Inches(1.7), Inches(5), Inches(0.5),
    "Key Features", size=18, color=ACCENT, bold=True)
bullets(sl, Inches(7.4), Inches(2.3), Inches(4.8), Inches(4.2), [
    "✅ 6 tokenized properties across US cities",
    "✅ Real-time investment calculator",
    "✅ Portfolio tracking + value chart",
    "✅ Monthly rental income history",
    "✅ 3-tier yield analysis (Gross / Net / Stress)",
    "✅ Compliance & Risk dashboard",
    "✅ Dual-level interactive tutorial",
    "✅ i18n English / Chinese support",
    "✅ Mobile-first responsive design",
], size=13, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 5 — Architecture
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(6), Inches(0.6),
    "System Architecture", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

# Three columns
cols = [
    ("Frontend (SPA)", [
        "index.html (shell)",
        "CSS: base / layout / components / pages",
        "JS modules (app, router, state, i18n)",
        "Pages: Explore, Detail, Confirm,",
        "  Portfolio, Income, Compliance, Profile",
        "Tutorial system (Beginner + Advanced)",
    ]),
    ("Data Layer", [
        "properties.js (6 properties w/ diligence)",
        "format.js (yield calc utilities)",
        "state.js (SPA state management)",
        "dom.js (UI utility functions)",
        "Phase 2: JSON API + services/",
    ]),
    ("Smart Contract (Planned)", [
        "ERC-20 token (mock)",
        "Roles: minter, burner, pauser",
        "Whitelist transfer restriction",
        "Automated rent distribution",
        "Oracle price feeds (Chainlink)",
        "Legal: SPV + Token Purchase Agreement",
    ]),
]

for i, (title, items) in enumerate(cols):
    x = Inches(0.8 + i * 4.1)
    rect(sl, x, Inches(1.5), Inches(3.8), Inches(5.2), fill=BG_CARD, border=ACCENT)
    txt(sl, x + Inches(0.2), Inches(1.7), Inches(3.4), Inches(0.5),
        title, size=16, color=ACCENT, bold=True)
    bullets(sl, x + Inches(0.2), Inches(2.3), Inches(3.4), Inches(4),
            items, size=12, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 6 — Demo: Property Exploration
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Demo: Property Exploration & Investment", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

items = [
    "Explore page: browse 6 tokenized properties across US (Detroit, Atlanta, Orlando, etc.)",
    "Filter by city or high-yield (8%+); search via filter chips",
    "Property cards show: city, address, token price, yield %, funding progress bar",
    "Risk badge (Valuation score: A/B/C) visible directly on cards",
    "Detail page: hero image, key metrics (value, token price, yield)",
    "Financial breakdown: monthly rent, mgmt fee (20%), net income",
    "3-tier yield: Gross → Net → Stress (80% occupancy)",
    "Asset Due Diligence: valuation source, lease expiry, vacancy rate, costs, documents",
    "Investment calculator: input amount, quick-amount selectors ($100–$5k)",
    "Live calculation: tokens received, est. monthly income, annual yield",
    "Confirm page: summary → select payment (USDC / Credit Card) → invest",
]
bullets(sl, Inches(0.8), Inches(1.4), Inches(8), Inches(5.5), items, size=13, color=WHITE)

# Screenshot placeholder
rect(sl, Inches(9.5), Inches(1.5), Inches(3.3), Inches(5.2), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(9.7), Inches(3.0), Inches(2.9), Inches(1.5),
    "📱\nScreenshots\nfrom Live Demo", size=18, color=GRAY, align=PP_ALIGN.CENTER)

# ══════════════════════════════════════════════════════════════
# SLIDE 7 — Demo: Portfolio & Income
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Demo: Portfolio & Income Tracking", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

txt(sl, Inches(0.8), Inches(1.5), Inches(5.5), Inches(0.5),
    "📊 Portfolio Page", size=20, color=GOLD, bold=True)
bullets(sl, Inches(0.8), Inches(2.1), Inches(5.5), Inches(3), [
    "Overview stats: total invested, current value, returns, return %",
    "Line chart: portfolio value over last 6 months (Jan–Jun)",
    "Holdings list: each property with icon, address, tokens, value, change",
    "Auto-updates on every investment",
], size=14, color=WHITE)

txt(sl, Inches(7), Inches(1.5), Inches(5.5), Inches(0.5),
    "💰 Income Page", size=20, color=GOLD, bold=True)
bullets(sl, Inches(7), Inches(2.1), Inches(5.5), Inches(3), [
    "Total earned all time (lifetime figure)",
    "This month: current month income",
    "Monthly timeline: per-property income breakdown",
    "Status indicators (paid) for each distribution",
    "Filter by property: All / 123 Main St / 456 Oak Ave / 789 Pine Rd",
], size=14, color=WHITE)

# Bottom: Mock data explanation
rect(sl, Inches(0.8), Inches(4.5), Inches(11.7), Inches(2.5), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(1), Inches(4.7), Inches(11), Inches(0.5),
    "📋 Data Model", size=18, color=ACCENT, bold=True)
bullets(sl, Inches(1), Inches(5.2), Inches(11), Inches(1.5), [
    "6 properties × $325K–$1.12M valuation × 6.5%–9.1% yield",
    "50–100 tokens per property, $10–$11/token price range",
    "Monthly rent $1,760–$8,500, management fee 18%–25%",
    "Portfolio generates ~$6.77/month in current income (3 holdings)",
], size=13, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 8 — Compliance & Risk
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Compliance & Risk Dashboard", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

items = [
    "🛡️ KYC Status: Verified — identity check completed",
    "👤 Investor Type: Non-Accredited (Retail) investor classification",
    "🌍 Jurisdiction: Taiwan (🇹🇼) — local regulatory compliance",
    "🔒 Transfer Restriction: Whitelist-only token transfers",
    "",
    "Risk Score Summary (5 dimensions):",
    "  • Liquidity (B)  • Tenant (A)  • Valuation (B)  • Legal (C)  • Concentration (A)",
    "",
    "Regulatory Framework:",
    "  • MiCA (EU) — Security Token classification",
    "  • SFC (HK) — Tokenized Securities Guidelines",
    "  • FSC (TW) — Securities-based tokens",
    "",
    "⚠️ Disclaimer: All data simulated for educational purposes",
]
bullets(sl, Inches(0.8), Inches(1.4), Inches(7), Inches(5.5), items, size=14, color=WHITE)

rect(sl, Inches(8.5), Inches(1.5), Inches(4.2), Inches(5.2), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(8.7), Inches(1.7), Inches(3.8), Inches(0.5),
    "Risk Levels", size=18, color=ACCENT, bold=True)
txt(sl, Inches(8.7), Inches(2.3), Inches(3.8), Inches(2.5),
    "Low (A) — Tenant, Concentration\n"
    "Medium (B) — Liquidity, Valuation\n"
    "High (C) — Legal\n\n"
    "The Legal risk rating reflects the\n"
    "nascent regulatory environment\n"
    "for security tokens in most\n"
    "jurisdictions.", size=13, color=GRAY)

# ══════════════════════════════════════════════════════════════
# SLIDE 9 — 3-Tier Yield Analysis
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "3-Tier Yield Analysis", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

items = [
    "Gross Yield: (Annual Rent) ÷ Property Value",
    "  → Simplest metric, ignores all costs",
    "  → Detroit example: ($4,700 × 12) ÷ $785,000 = 7.2%",
    "",
    "Net Yield: (Annual Rent − All Expenses) ÷ Property Value",
    "  → Deductions: management (20%), property tax, insurance, maintenance, platform fee (0.5%)",
    "  → Detroit example: (56,400 − 11,280 − 4,500 − 1,200 − 3,600 − 3,925) ÷ 785,000 = 4.07%",
    "",
    "Stress Scenario: Net Yield × 80% Occupancy",
    "  → Simulates a downturn: 20% vacancy rate",
    "  → Industry standard for conservative real estate modeling",
    "  → Detroit example: based on 80% occupancy = 3.16%",
]
bullets(sl, Inches(0.8), Inches(1.4), Inches(7.5), Inches(5.5), items, size=14, color=WHITE)

# Formula box
rect(sl, Inches(8.8), Inches(1.5), Inches(4), Inches(2.5), fill=BG_CARD, border=GOLD)
txt(sl, Inches(9), Inches(1.7), Inches(3.6), Inches(0.4),
    "Formula", size=16, color=GOLD, bold=True)
txt(sl, Inches(9), Inches(2.2), Inches(3.6), Inches(1.5),
    "Net Yield = (Rent − Mgmt − Tax\n"
    "              − Insurance − Maint\n"
    "              − Platform Fee) ÷ Value\n\n"
    "Stress Yield = Net Yield × 0.80", size=12, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 10 — Tutorial System
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Dual-Level Tutorial System", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

txt(sl, Inches(0.8), Inches(1.5), Inches(5), Inches(0.5),
    "🌱 Beginner (5 steps)", size=22, color=GOLD, bold=True)
bullets(sl, Inches(0.8), Inches(2.1), Inches(5), Inches(2), [
    "1. Welcome — What is RWA tokenization",
    "2. Browse Properties — Token price, yield, city",
    "3. Invest — Investment calculator + live preview",
    "4. Portfolio — Track holdings & portfolio value",
    "5. Income — Monthly rental distribution history",
], size=14, color=WHITE)

txt(sl, Inches(7), Inches(1.5), Inches(5), Inches(0.5),
    "🎓 Advanced (7 steps)", size=22, color=GOLD, bold=True)
bullets(sl, Inches(7), Inches(2.1), Inches(5), Inches(3.5), [
    "1. SPV & Legal Structure — What tokens represent",
    "2. KYC/AML & Compliance — Regulatory requirements",
    "3. Oracle & Data Sources — Where data comes from",
    "4. Secondary Liquidity — Exit mechanisms",
    "5. Risk Model — Beyond yield: 5 risk dimensions",
    "6. Smart Contract — ERC-20, roles, whitelist",
    "7. Real World vs Demo — What's simulated",
], size=14, color=WHITE)

rect(sl, Inches(0.8), Inches(4.8), Inches(11.7), Inches(2.2), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(1), Inches(5.0), Inches(11), Inches(0.5),
    "Implementation", size=16, color=ACCENT, bold=True)
bullets(sl, Inches(1), Inches(5.5), Inches(11), Inches(1.5), [
    "Spotlight overlay highlighting target elements; smooth scroll-into-view; multi-language support",
    "Step indicator dots + Back/Skip/Next navigation; responsive layout (desktop & mobile)",
    "Persistent state via localStorage (auto-show on first visit, manual trigger via Guide button)",
], size=12, color=GRAY)

# ══════════════════════════════════════════════════════════════
# SLIDE 11 — Tokenomics
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Tokenomics Canvas", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

items_left = [
    "Token Name: RealRWA (tRWA)",
    "Token Type: ERC-20 (planned)",
    "Total Supply: 10,000,000 (500,000 reserved for platform)",
    "Peg: 1 token ≈ $10 face value (at issuance)",
    "Underlying Asset: US multi-family real estate portfolio",
]
items_right = [
    "Revenue Model:",
    "  • Platform fee: 0.5% of AUM/year",
    "  • Management fee: 18–25% of rental income",
    "  • Secondary market: 0.3% per trade",
    "",
    "Roles:",
    "  • Minter: platform (new properties)",
    "  • Burner: platform (redemptions)",
    "  • Pauser: compliance (emergency)",
    "  • Whitelist Admin: KYC verification",
]

bullets(sl, Inches(0.8), Inches(1.4), Inches(5.5), Inches(3), items_left, size=14, color=WHITE)
bullets(sl, Inches(7), Inches(1.4), Inches(5.5), Inches(3), items_right, size=14, color=WHITE)

# Bottom: Use Case Canvas summary
rect(sl, Inches(0.8), Inches(4.5), Inches(11.7), Inches(2.5), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(1), Inches(4.7), Inches(11), Inches(0.5),
    "Use Case Canvas", size=16, color=ACCENT, bold=True)
bullets(sl, Inches(1), Inches(5.2), Inches(11), Inches(1.5), [
    "Target Users: Retail investors seeking real estate exposure (min. $50), students learning RWA concepts",
    "Pain Points: High entry barrier for real estate, limited liquidity, complex legal structures, lack of transparency",
    "Solution: Fractional tokenization, 24/7 secondary market, built-in KYC/compliance, educational tutorials",
], size=13, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 12 — Technical Implementation
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Technical Implementation", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

cols = [
    ("Frontend (SPA)", Inches(1.5), [
        "Vanilla JS (no framework)",
        "20 modular JS files",
        "CSS3 with CSS variables",
        "Responsive mobile-first",
        "i18n EN/ZH support",
        "SPA routing (history)",
        "State management",
        "Dual-level tutorial overlay",
    ]),
    ("Server", Inches(1.5), [
        "Node.js + Express",
        "RESTful API endpoints",
        "Serves static files",
        "Vercel deployment",
        "server.js (125 lines)",
        "vercel.json config",
        "Mock data layer",
        "Phase 2: JSON API",
    ]),
    ("Smart Contract (Plan)", Inches(1.5), [
        "Solidity ERC-20 token",
        "Mint/burn/pause roles",
        "Whitelist transfer check",
        "Automated rent distribution",
        "Chainlink oracle ready",
        "OpenZeppelin standards",
        "Hardhat testing",
        "Sepolia testnet (plan)",
    ]),
]

for i, (title, y, items) in enumerate(cols):
    x = Inches(0.8 + i * 4.1)
    rect(sl, x, Inches(1.4), Inches(3.8), Inches(5.2), fill=BG_CARD, border=ACCENT)
    txt(sl, x + Inches(0.2), Inches(1.5), Inches(3.4), Inches(0.5),
        title, size=16, color=ACCENT, bold=True)
    bullets(sl, x + Inches(0.2), Inches(y + 0.5), Inches(3.4), Inches(4),
            items, size=13, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 13 — Due Diligence Data
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Asset Due Diligence Framework", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

bullets(sl, Inches(0.8), Inches(1.5), Inches(7), Inches(2), [
    "Every property includes a full diligence section on the Detail page:",
    "  • Valuation Source: Third-party appraisal (2026 Q1)",
    "  • Lease Expiry: When current tenant lease ends",
    "  • Vacancy Rate: Current vacancy % (range: 2.1%–5.8%)",
    "  • Cost Breakdown: Insurance, Property Tax, Maintenance Reserve, Platform Fee",
], size=14, color=WHITE)

# Sample data table
headers = ["Property", "Value", "Rent/mo", "Expenses/yr", "Net Yield", "Stress Yield"]
rows = [
    ["Detroit",     "$785K", "$4,700", "$23,005", "4.07%", "3.16%"],
    ["Atlanta",     "$452K", "$3,200", "$13,760", "3.99%", "3.09%"],
    ["Orlando",     "$1.12M","$8,500", "$56,600", "3.68%", "2.84%"],
    ["Cleveland",   "$520K", "$2,950", "$12,400", "3.67%", "2.83%"],
    ["Memphis",     "$638K", "$4,200", "$19,500", "3.78%", "2.92%"],
    ["Kansas City", "$325K", "$1,760", "$8,630", "3.46%", "2.66%"],
]

rect(sl, Inches(0.8), Inches(3.3), Inches(11.7), Inches(3.8), fill=BG_CARD, border=ACCENT)
# Table header
y_off = Inches(3.5)
for j, h in enumerate(headers):
    x_off = Inches(0.8 + j * 1.95)
    txt(sl, x_off + Inches(0.1), y_off, Inches(1.8), Inches(0.4),
        h, size=11, color=ACCENT, bold=True)
# Table rows
for i, row in enumerate(rows):
    for j, val in enumerate(row):
        x_off = Inches(0.8 + j * 1.95)
        txt(sl, x_off + Inches(0.1), y_off + Inches(0.4 + i * 0.45), Inches(1.8), Inches(0.4),
            val, size=11, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 14 — Future Roadmap
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Future Roadmap", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

phases = [
    ("Phase 2 (2 weeks)", GOLD, [
        "Data layer → JSON API / services abstraction",
        "Wallet connect (MetaMask mock)",
        "USDC payment flow (pending→confirmed→failed)",
        "Tokenomics Canvas info page",
        "Enhanced data models (Offering, Investor, Distribution)",
    ]),
    ("Phase 3 (1 month)", ACCENT, [
        "RWA Deal Simulator — generate term sheets from inputs",
        "Risk Score Dashboard — radar chart comparison",
        "Distribution Ledger — monthly rent→wallet timeline",
        "Secondary Liquidity Lab — mock whitelist marketplace",
        "Cross-Asset Comparison (Real Estate, T-Bill, Private Credit)",
    ]),
    ("Production", RED, [
        "On-chain smart contracts (ERC-20, whitelist, distribution)",
        "Chainlink oracle integration for valuations",
        "Legal: SPV formation + Token Purchase Agreement",
        "Regulatory: licensed broker-dealer partnership",
        "Security audit + penetration testing",
    ]),
]

for i, (title, color, items) in enumerate(phases):
    y = Inches(1.5 + i * 2.0)
    rect(sl, Inches(0.8), y, Inches(11.7), Inches(1.8), fill=BG_CARD, border=color)
    txt(sl, Inches(1), y + Inches(0.1), Inches(3), Inches(0.4),
        title, size=16, color=color, bold=True)
    bullets(sl, Inches(1), y + Inches(0.5), Inches(11.2), Inches(1.2),
            items, size=12, color=WHITE)

# ══════════════════════════════════════════════════════════════
# SLIDE 15 — Conclusion
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(0.4), Inches(8), Inches(0.6),
    "Conclusion", size=30, color=ACCENT, bold=True)
accent_line(sl, Inches(0.8), Inches(1.1), Inches(4))

bullets(sl, Inches(0.8), Inches(1.5), Inches(7), Inches(4.5), [
    "RealRWA demonstrates the full lifecycle of tokenized real estate investment:",
    "",
    "✓ Browse tokenized properties with full due diligence",
    "✓ Invest with fractional ownership ($50 minimum)",
    "✓ Track portfolio value & monthly income",
    "✓ Understand compliance, risk & yield mechanics",
    "✓ Learn through interactive dual-level tutorials",
    "",
    "Educational value: bridges blockchain technology with",
    "traditional real estate investing concepts.",
    "",
    "Next: Smart contract deployment → real testnet demo",
], size=16, color=WHITE)

rect(sl, Inches(8.5), Inches(1.5), Inches(4.2), Inches(4.5), fill=BG_CARD, border=ACCENT)
txt(sl, Inches(8.7), Inches(1.7), Inches(3.8), Inches(0.5),
    "Key Takeaways", size=18, color=ACCENT, bold=True)
txt(sl, Inches(8.7), Inches(2.3), Inches(3.8), Inches(3.5),
    "1. RWA tokenization is the\n"
    "   fastest-growing sector in\n"
    "   crypto (est. $16T by 2030)\n\n"
    "2. Compliance and risk\n"
    "   transparency are critical\n"
    "   for mainstream adoption\n\n"
    "3. Education is the #1 barrier\n"
    "   — our prototype solves this\n"
    "   with the dual-level tutorial\n\n"
    "4. Built for the classroom,\n"
    "   designed for production",
    size=13, color=GRAY)

# ══════════════════════════════════════════════════════════════
# SLIDE 16 — Q&A
# ══════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(sl)
txt(sl, Inches(0.8), Inches(2.5), Inches(11), Inches(1),
    "Thank You! 🤝", size=48, color=ACCENT, bold=True, align=PP_ALIGN.CENTER)
txt(sl, Inches(0.8), Inches(3.5), Inches(11), Inches(0.8),
    "Questions & Discussion", size=28, color=WHITE, align=PP_ALIGN.CENTER)
accent_line(sl, Inches(5.5), Inches(4.3), Inches(2.5))
txt(sl, Inches(0.8), Inches(4.8), Inches(11), Inches(0.6),
    "RealRWA — Tokenized Real Estate Investment Platform", size=16, color=GRAY, align=PP_ALIGN.CENTER)
txt(sl, Inches(0.8), Inches(5.3), Inches(11), Inches(0.5),
    "github.com/your-org/realrwa  |  Built with ❤️ for Fintech Education", size=14, color=DIMGRAY, align=PP_ALIGN.CENTER)

# ── save ──
out = r"C:\Users\User\Desktop\Codex\RWA_pratice\RealRWA_Presentation.pptx"
prs.save(out)
print("PPT saved to:", out)
print("   Slides:", len(prs.slides))
