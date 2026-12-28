import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DS } from '@/tokens';

/**
 * /the-council — public landing for The Council programme (LYC Partners).
 *
 * Positioning: senior executive programme shelf (peer cohort, case-based,
 * applied to the participant's own numbers). China leadership / China-expat
 * context throughout. Register: evidence first, one argument a page, no
 * slogans, no outcome claims, no network or headcount claims.
 *
 * Fees are marked provisional on purpose: the season opens 6 January 2027.
 */

const mono: React.CSSProperties = {
  fontFamily: DS.monoFont,
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontWeight: 500,
};

const container: React.CSSProperties = { maxWidth: 940, margin: '0 auto', padding: '0 32px' };

const eyebrow: React.CSSProperties = { ...mono, color: DS.muted, marginBottom: 18, display: 'inline-block' };

const h2: React.CSSProperties = {
  fontFamily: DS.headingFont,
  fontSize: 34,
  lineHeight: 1.15,
  letterSpacing: '-0.02em',
  color: DS.text,
  margin: '0 0 18px',
  fontWeight: 600,
};

const body: React.CSSProperties = { fontSize: 16.5, lineHeight: 1.7, color: DS.textSecondary, margin: '0 0 14px' };

const rule: React.CSSProperties = { height: 1, background: DS.border, margin: '0 0 40px' };

const section: React.CSSProperties = { padding: '64px 0' };

const btn = (primary: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '13px 24px',
  fontSize: 14,
  fontWeight: 500,
  textDecoration: 'none',
  border: `1px solid ${primary ? DS.accent : DS.text}`,
  background: primary ? DS.accent : 'transparent',
  color: primary ? DS.bg : DS.text,
  fontFamily: DS.bodyFont,
});

const sessions = [
  ['C1', '27 January', 'What wins', 'Four strategies are producing growth in China, and each requires two signatures — one at headquarters, one in China. Which one is the company actually running?'],
  ['C2', '24 February', 'Price and P&L', 'A single country number conceals which part of the business pays for the rest. Split it three ways, then name who may approve the split.'],
  ['C3', '31 March', 'Signature, budget', 'The decision moves to China and the money stays in the region. What to ask for, what to trade, and whose signature holds beyond the budget cycle.'],
  ['C4', '28 April', 'Approval calendar', 'Nine weeks is not processing time; it is a schedule of meetings in another time zone. Two steps removed without losing a signature.'],
  ['C5', '26 May', 'What the gap costs', 'Years are lost between two countries rather than in the market. Price the gap on your own figures.'],
  ['C6', '30 June', 'The half-year read', 'What moved, measured against what each participant said would move in January.'],
] as const;

const fees = [
  ['Free kit', 'The instrument used in every session. Four rows, one page.', 'Free'],
  ['Recording', 'One session, chaptered, released a week after the live date.', '1,480'],
  ['Single place', 'One live session. Twenty places, one per company.', '5,800'],
  ['Cohort', 'Four weeks, ten participants, the page defended three times.', '24,000'],
  ['Private', 'Ninety minutes with the two signatories, in one room.', '45,000'],
  ['Advisory', 'Monthly access for a year. Three clients, capped.', '220,000'],
] as const;

const classes = [
  ['1', 'The number', 'What the China profit and loss account conceals — allocation, reporting unit, margin gap.'],
  ['2', 'Authority', 'Where the decision stops, what headquarters reserves, and why one approval costs a quarter.'],
  ['3', 'Capability', 'What a local competitor cannot replicate, what localisation actually buys, and what to stop funding.'],
  ['4', 'People', 'Concentration risk, succession in a team too small to have any, and the expatriate arithmetic.'],
  ['5', 'Career', 'What the role costs the person doing it, and what it qualifies them for next.'],
] as const;

export const TheCouncilPage: React.FC = () => {
  return (
    <main style={{ background: DS.bg, color: DS.text }}>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section style={{ padding: '88px 0 56px', borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>LYC Partners · Hong Kong · Season 2027</span>
          <h1
            style={{
              fontFamily: DS.headingFont,
              fontSize: 52,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              margin: '0 0 22px',
              fontWeight: 600,
              maxWidth: 780,
            }}
          >
            The China mandate
          </h1>
          <p style={{ ...body, fontSize: 19, maxWidth: 700, color: DS.text }}>
            Senior executives who run a China business for a global group hold the profit and
            loss account but not the authority to change it. Six sessions, one a month, a cohort
            of twenty, each built around a single decision that has stalled for exactly that
            reason.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <Link to="/contact" style={btn(true)}>
              Request a place <ArrowRight size={16} />
            </Link>
            <a href="#the-six" style={btn(false)}>
              The six sessions
            </a>
          </div>
          <div style={{ ...mono, color: DS.mutedDim, marginTop: 26 }}>
            16:00–17:30 HKT · Last Wednesday monthly · January–June 2027 · Twenty places
          </div>
        </div>
      </section>

      {/* ── What it is ─────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>What it is</span>
          <h2 style={h2}>A programme, not a course</h2>
          <p style={body}>
            Six live sessions on video, one a month, ninety minutes each, capped at twenty
            participants and one per company. Each session examines one decision: how the
            profit and loss account is split, who may move a price, who signs locally, how long
            an approval takes. Two practitioners who have run these businesses take opposing
            positions on it, and the disagreement is the material.
          </p>
          <p style={body}>
            It sits on the same shelf as a senior executive programme run by a business school
            for people already running a business — a fixed peer cohort, case-based discussion,
            work applied to the participant's own numbers. It is not a degree, it carries no
            certificate or alumni status, and it claims no affiliation with any school.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            Between sessions there is a one-page pre-read, a written review of your page within
            48 hours, and the recording.
          </p>
        </div>
      </section>

      {/* ── The problem ────────────────────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>The problem</span>
          <h2 style={h2}>The capital moved. The authority didn't.</h2>
          <p style={body}>
            Foreign investment into China fell 2.4% in the ten months to October 2026, to RMB
            606.9 billion. Investment into high-technology activities rose 31.3% over the same
            period and now accounts for 41.7% of the total. The money did not leave the market;
            it reallocated inside it, and the decision to follow that reallocation is taken
            outside China.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            That is the structural feature of the job. The executive running the China business
            holds the number and defends it. The authority to change the shape of the business
            sits with a committee that meets six or eight time zones away, on a calendar built
            for a different market.
          </p>
        </div>
      </section>

      {/* ── Who it is for ──────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>Who it is for</span>
          <h2 style={h2}>One per company</h2>
          <p style={body}>
            Executives who hold a China number and answer for it outside the market: country
            managers and managing directors of foreign-owned companies, regional vice presidents
            covering China from Hong Kong or Singapore, finance directors who own the local
            profit and loss account, and functional leaders whose budgets are approved abroad.
          </p>
          <p style={body}>
            It is also built for the expatriate executive whose role is being localised, and who
            is deciding whether to stay for the next cycle.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            What the group has in common is not seniority. It is that the authority to decide
            sits in another country. Applicants without a live decision to bring are declined,
            because the room only works if every place carries one.
          </p>
        </div>
      </section>

      {/* ── The six sessions ───────────────────────────────── */}
      <section id="the-six" style={{ ...section, borderTop: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>Season 2027</span>
          <h2 style={h2}>Six sessions</h2>
          <p style={body}>
            One decision per session. Each stands alone, so entry is possible in any month.
          </p>
          <div style={{ marginTop: 26 }}>
            {sessions.map(([code, date, title, text]) => (
              <div
                key={code}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 130px 1fr',
                  gap: 18,
                  padding: '22px 0',
                  borderTop: `1px solid ${DS.border}`,
                  alignItems: 'start',
                }}
              >
                <div style={{ ...mono, color: DS.accent }}>{code}</div>
                <div style={{ ...mono, color: DS.muted, paddingTop: 2 }}>{date}</div>
                <div>
                  <div style={{ fontFamily: DS.headingFont, fontSize: 21, marginBottom: 6, fontWeight: 600 }}>
                    {title}
                  </div>
                  <div style={{ fontSize: 15.5, lineHeight: 1.65, color: DS.textSecondary }}>{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Masterclasses ──────────────────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>Curriculum</span>
          <h2 style={h2}>Twenty-five masterclasses</h2>
          <p style={body}>
            Five domains of the China leadership role, five masterclasses each. Every one runs
            ninety minutes and produces a document or a number, not notes. Ten have a complete
            timed run sheet; ten are outlines with a defined output; five are scheduled as live
            sessions through June 2027.
          </p>
          <div style={{ marginTop: 24 }}>
            {classes.map(([n, name, text]) => (
              <div
                key={n}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '44px 190px 1fr',
                  gap: 18,
                  padding: '18px 0',
                  borderTop: `1px solid ${DS.border}`,
                }}
              >
                <div style={{ ...mono, color: DS.mutedDim }}>{n}</div>
                <div style={{ fontFamily: DS.headingFont, fontSize: 18, fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: 15, lineHeight: 1.6, color: DS.textSecondary }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fees ───────────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>Fees · HKD · provisional until 6 January</span>
          <h2 style={h2}>Six ways in</h2>
          <p style={body}>
            The fee does not vary with the number of participants a company sends. Nothing is
            sold inside a session. Figures below are indicative for the 2027 season and are
            confirmed at registration.
          </p>
          <div style={{ marginTop: 24 }}>
            {fees.map(([name, text, price]) => (
              <div
                key={name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 160px',
                  gap: 20,
                  padding: '20px 0',
                  borderTop: `1px solid ${DS.border}`,
                  alignItems: 'baseline',
                }}
              >
                <div>
                  <div style={{ fontFamily: DS.headingFont, fontSize: 18, fontWeight: 600, marginBottom: 4 }}>
                    {name}
                  </div>
                  <div style={{ fontSize: 15, color: DS.textSecondary, lineHeight: 1.6 }}>{text}</div>
                </div>
                <div style={{ fontFamily: DS.monoFont, fontSize: 15, textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {price === 'Free' ? 'Free' : `${price} HKD`}
                </div>
              </div>
            ))}
          </div>
          <p style={{ ...mono, color: DS.mutedDim, marginTop: 22 }}>
            Full refund to 20 January, then a substitute may attend. Invoiced from Hong Kong.
          </p>
        </div>
      </section>

      {/* ── Close ──────────────────────────────────────────── */}
      <section style={{ ...section, borderTop: `1px solid ${DS.border}` }}>
        <div style={container}>
          <h2 style={{ ...h2, maxWidth: 640 }}>Twenty places, one per company</h2>
          <p style={{ ...body, maxWidth: 640 }}>
            Registration opens 6 January 2027. If you are carrying a decision that has been
            unsigned since the summer, say what it is and who has to sign it. That is the
            conversation we start with.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
            <Link to="/contact" style={btn(true)}>
              Request a place <ArrowRight size={16} />
            </Link>
            <Link to="/dex" style={btn(false)}>
              See DEX
            </Link>
          </div>
        </div>
      </section>

      <div style={{ borderTop: `1px solid ${DS.border}`, padding: '26px 0' }}>
        <div style={{ ...container, ...mono, color: DS.mutedDim, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <span>The Council · LYC Partners · Hong Kong</span>
          <span>Season 2027</span>
        </div>
      </div>
    </main>
  );
};

export default TheCouncilPage;
