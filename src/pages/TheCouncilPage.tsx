import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DS } from '@/tokens';

/**
 * /the-council — the programme page (LYC Partners).
 *
 * Register rule, revision 6 (28 Dec 2026): every title, subtitle and section
 * lead is self-explanatory in four sentences — what it is, who it is for, what
 * it is for, what it solves. No term is used before it is explained. Nothing is
 * left to inference: the reader must be able to decide, from the title alone,
 * whether this concerns them.
 *
 * Fees carry HKD and are provisional until registration opens, 6 January 2027.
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
  maxWidth: 760,
};

const body: React.CSSProperties = { fontSize: 16.5, lineHeight: 1.7, color: DS.textSecondary, margin: '0 0 14px' };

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

/** Each session is announced as an event: date, plain title, what it settles. */
const sessions = [
  [
    'C1',
    '27 January 2027',
    'Which China strategy your company is really running, and who has to sign it',
    'Four growth strategies are working in China at the moment, and each one needs a signature in China and a signature at headquarters. This session is for executives who cannot tell which of the four their company is actually running. By the end, each participant has named the one in place and the person abroad who has to agree to it.',
  ],
  [
    'C2',
    '24 February 2027',
    'What the China profit and loss contains, and who decides how it is divided',
    'One country total hides which part of the business is paying for the rest. This session is for the executive who reports that total upwards and is then asked why margin is thin. Participants split their own numbers three ways and leave knowing which lines they can change without approval.',
  ],
  [
    'C3',
    '31 March 2027',
    'The decision has moved to China but the budget has not: what to ask for, and what to trade',
    'Companies keep the authority in the region long after they have moved the work to China. This session is for executives whose local team owns the outcome but not the money. Participants leave with the specific request to put to their regional office, and what they are prepared to give in return.',
  ],
  [
    'C4',
    '28 April 2027',
    'Why one approval takes nine weeks, and where those nine weeks actually go',
    'The delay is not paperwork. It is a series of meetings held in another time zone, on another company calendar. This session is for anyone who has been told a decision is "in the process" since the summer. Participants map their own approval chain and remove two steps without losing a required signature.',
  ],
  [
    'C5',
    '26 May 2027',
    'What a year of disagreement between headquarters and China costs, in money',
    'When the two ends of a company disagree, the cost rarely appears in the market. It appears in the year that passes. This session is for executives preparing to defend a decision that has already been delayed. Participants price that delay on their own figures and take the number back into the room.',
  ],
  [
    'C6',
    '30 June 2027',
    'What changed in six months, against what each participant said would change in January',
    'At the first session every participant writes down what they expect to move by June. This closing session is for the same twenty people, to compare the prediction with the result. It is the only session that requires having attended the first, and it is where the season becomes evidence rather than conversation.',
  ],
] as const;

/** Six ways to take part, each stated as what it is and who it suits. */
const fees = [
  [
    'The one-page review, free',
    'The single page every session is built around: four rows, one decision, who signs it, what waiting costs. You can request it without joining the programme, and keep it either way.',
    'Free',
  ],
  [
    'One session, recorded',
    'A recording of one session, chaptered, sent a week after the live date. For executives who cannot attend at 16:00 Hong Kong time, or who want to pass one session to a colleague.',
    '1,480',
  ],
  [
    'One live place',
    'A seat in one live session, one of twenty, one per company. For a decision you want examined in the room rather than on a recording.',
    '5,800',
  ],
  [
    'Four sessions, one company',
    'Four consecutive sessions for up to ten people from one company, with the page defended three times across the four. For a leadership team that needs to agree among itself before it argues upward.',
    '24,000',
  ],
  [
    'One closed session',
    'Ninety minutes, closed, with the two people who actually sign: one in China, one at headquarters. For a decision that has already failed to clear once.',
    '45,000',
  ],
  [
    'Advisory, one year',
    'Monthly access for twelve months outside the public programme, capped at three companies so the time is real. For a company that wants the argument rehearsed before it is made.',
    '220,000',
  ],
] as const;

/** Five parts of the job, five working sessions each; every one produces a document. */
const classes = [
  [
    '1',
    'Money: what the China profit and loss really contains',
    'Five sessions on how a country result is built and where it is decided. Each one ends with a one-page split of your own numbers, in a form headquarters recognises. For finance directors and country managers asked for margin they cannot explain.',
  ],
  [
    '2',
    'Authority: who can approve what, and how long it takes',
    'Five sessions on where a decision actually stops in a company run from another country. Each one ends with a named approval map: who signs, in what order, on which dates. For executives who hold the result but not the change.',
  ],
  [
    '3',
    'Capability: what a local competitor can copy, and what it cannot',
    'Five sessions on what localisation buys and what it only appears to buy. Each one ends with two short lists: what to protect, and what to stop funding. For executives under pressure to localise everything at once, or nothing at all.',
  ],
  [
    '4',
    'People: who you cannot afford to lose this year',
    'Five sessions on a team too small to have a bench, and on what an expatriate package costs both sides. Each one ends with a named successor and a date. For leaders who know the risk sits with two or three people and have not written it down.',
  ],
  [
    '5',
    'Career: what the China role costs, and what it qualifies you for next',
    'Five sessions on the job itself: the travel, the time zone, the fact that the role is often localised around the person doing it. Each one ends with a written case for the next role, in the language of the people who decide it. For executives deciding whether to stay another cycle.',
  ],
] as const;

export const TheCouncilPage: React.FC = () => {
  return (
    <main style={{ background: DS.bg, color: DS.text }}>
      {/* ── Title ──────────────────────────────────────────── */}
      <section style={{ padding: '88px 0 56px', borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>LYC Partners · Hong Kong · The Council · Season 2027</span>
          <h1
            style={{
              fontFamily: DS.headingFont,
              fontSize: 48,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              margin: '0 0 24px',
              fontWeight: 600,
              maxWidth: 820,
            }}
          >
            The Council: six monthly sessions for executives who run a China business and cannot change it on their own
          </h1>
          <p style={{ ...body, fontSize: 19, maxWidth: 720, color: DS.text }}>
            The Council is a programme of six live sessions, one a month from January to June 2027,
            for people who run a China business for a company based somewhere else. It is for
            country managers, regional vice presidents, finance directors and expatriate executives
            whose name is on the China result while the decisions are signed outside China. It
            exists to get one stalled decision — a price, a budget, a hire, a local structure —
            approved faster, and to make the case in the form headquarters can act on. It solves a
            single problem: the authority to change the business sits six or eight time zones away,
            and the person running the business holds the number but not the permission.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <Link to="/contact" style={btn(true)}>
              Request a place <ArrowRight size={16} />
            </Link>
            <a href="#the-six" style={btn(false)}>
              See the six sessions
            </a>
          </div>
          <div style={{ ...mono, color: DS.mutedDim, marginTop: 26 }}>
            16:00–17:30 Hong Kong time · last Wednesday of the month · twenty places, one per company
          </div>
        </div>
      </section>

      {/* ── What a session is ──────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>What happens, in plain terms</span>
          <h2 style={h2}>Ninety minutes on one decision, with two people who have made it before</h2>
          <p style={body}>
            Each session takes one decision that is stuck in most companies operating in China:
            how the profit is split, who may move a price, who signs locally, how long an approval
            is allowed to take. Two executives who have run these businesses argue opposite sides
            of it for the first half. The disagreement is the material — not a slide, not a
            framework, not a certificate.
          </p>
          <p style={body}>
            In the second half each participant puts their own stalled decision on the table and
            defends it against the room. You leave with a written review of your page within 48
            hours, and a version of the argument you can send to the person who has to sign it.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            It is built like a senior executive programme at a business school — the same people
            each month, real cases rather than case studies, work applied to your own numbers. It
            is not a degree, it confers no certificate or alumni status, and it claims no
            affiliation with any school.
          </p>
        </div>
      </section>

      {/* ── Why it exists ──────────────────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>Why this is worth six months</span>
          <h2 style={h2}>
            Foreign money in China is being reallocated, and the decision to follow it is still taken outside China
          </h2>
          <p style={body}>
            Foreign investment into China fell 2.4% in the ten months to October 2026, to RMB 606.9
            billion. Investment into high-technology activities rose 31.3% over the same period and
            now accounts for 41.7% of the total. The money did not leave the market; it moved inside
            it. The executive who sees where it moved is rarely the one who can approve following it.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            That is the structural feature of the job, and it is not a personal failing. The China
            executive holds the number and defends it; the authority to change the shape of the
            business sits with a committee that meets six or eight time zones away, on a calendar
            built for a different market.
          </p>
        </div>
      </section>

      {/* ── Who takes a place ──────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>Who this is for, and who it is not for</span>
          <h2 style={h2}>One place per company, for the person who has to carry the decision upward</h2>
          <p style={body}>
            The room is twenty people who all hold a China number and answer for it outside the
            market. That means country managers and managing directors of foreign-owned companies,
            regional vice presidents covering China from Hong Kong or Singapore, finance directors
            who own the local result, functional leaders whose budgets are approved abroad, and
            expatriate executives whose role is being localised while they are still in it.
          </p>
          <p style={body}>
            What they share is not seniority. It is that the authority to decide sits in another
            country, and that they have a decision which has gone unsigned since the summer.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            It is not for consultants selling into China, for executives who can already approve
            what they need, or for anyone collecting a certificate. Applicants without a live
            decision to bring are declined, because the room only works if every place carries one.
          </p>
        </div>
      </section>

      {/* ── The six sessions ───────────────────────────────── */}
      <section id="the-six" style={{ ...section, borderTop: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>The six events of the 2027 season</span>
          <h2 style={h2}>Six dates, six decisions, each session complete on its own</h2>
          <p style={body}>
            You can enter at any month; each session stands alone except the last, which compares
            what participants predicted in January with what actually moved. Every title below says
            what the session settles and who it is for, so you can judge in one reading whether the
            month concerns you.
          </p>
          <div style={{ marginTop: 26 }}>
            {sessions.map(([code, date, title, text]) => (
              <div
                key={code}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 150px 1fr',
                  gap: 18,
                  padding: '24px 0',
                  borderTop: `1px solid ${DS.border}`,
                  alignItems: 'start',
                }}
              >
                <div style={{ ...mono, color: DS.accent }}>{code}</div>
                <div style={{ ...mono, color: DS.muted, paddingTop: 2 }}>{date}</div>
                <div>
                  <div style={{ fontFamily: DS.headingFont, fontSize: 21, lineHeight: 1.3, marginBottom: 8, fontWeight: 600 }}>
                    {title}
                  </div>
                  <div style={{ fontSize: 15.5, lineHeight: 1.65, color: DS.textSecondary }}>{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The five parts of the job ──────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>The rest of the year: twenty-five working sessions</span>
          <h2 style={h2}>Five parts of the job, five sessions each, and every one ends with a document you can send</h2>
          <p style={body}>
            Between and beyond the six live sessions, the programme is organised around the five
            things a China executive is actually judged on. Each part has five ninety-minute
            sessions and each session produces something concrete: a number, a map, a list, a name,
            a written case. Ten of the twenty-five have a complete timed run sheet; ten are outlines
            with the output fixed; five are booked as live sessions through June 2027.
          </p>
          <div style={{ marginTop: 24 }}>
            {classes.map(([n, name, text]) => (
              <div
                key={n}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '44px 240px 1fr',
                  gap: 18,
                  padding: '20px 0',
                  borderTop: `1px solid ${DS.border}`,
                  alignItems: 'start',
                }}
              >
                <div style={{ ...mono, color: DS.mutedDim }}>{n}</div>
                <div style={{ fontFamily: DS.headingFont, fontSize: 18, lineHeight: 1.35, fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: 15, lineHeight: 1.6, color: DS.textSecondary }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fees ───────────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>What it costs · Hong Kong dollars · provisional until 6 January 2027</span>
          <h2 style={h2}>Six ways to take part, each stated as what you get and who it suits</h2>
          <p style={body}>
            Nothing is sold inside a session. The figures below are indicative for the 2027 season
            and are confirmed in writing at registration. A single live place is 4,800 until 20
            January, and 5,800 after that.
          </p>
          <div style={{ marginTop: 24 }}>
            {fees.map(([name, text, price]) => (
              <div
                key={name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 160px',
                  gap: 20,
                  padding: '22px 0',
                  borderTop: `1px solid ${DS.border}`,
                  alignItems: 'baseline',
                }}
              >
                <div>
                  <div style={{ fontFamily: DS.headingFont, fontSize: 18, fontWeight: 600, marginBottom: 5 }}>{name}</div>
                  <div style={{ fontSize: 15, color: DS.textSecondary, lineHeight: 1.6 }}>{text}</div>
                </div>
                <div style={{ fontFamily: DS.monoFont, fontSize: 15, textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {price === 'Free' ? 'Free' : `${price} HKD`}
                </div>
              </div>
            ))}
          </div>
          <p style={{ ...mono, color: DS.mutedDim, marginTop: 22 }}>
            Full refund to 20 January 2027, after which a substitute may attend. Invoiced from Hong Kong.
          </p>
        </div>
      </section>

      {/* ── Next step ──────────────────────────────────────── */}
      <section style={{ ...section, borderTop: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>The next step</span>
          <h2 style={{ ...h2, maxWidth: 680 }}>Tell us the decision that has been waiting, and who has to sign it</h2>
          <p style={{ ...body, maxWidth: 680 }}>
            Registration opens 6 January 2027 and takes twenty places, one per company. The
            application is a single page: the decision, the person abroad who signs it, and what
            the wait has already cost. We read it and reply within two working days, either with a
            place or with the reason the room is not right for you.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
            <Link to="/contact" style={btn(true)}>
              Request a place <ArrowRight size={16} />
            </Link>
            <Link to="/dex" style={btn(false)}>
              See DEX, the assessment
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
