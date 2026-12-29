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
    'Why headquarters does not hear what China reports, and what makes it listen',
    'Paper behind it: Get HQ to Listen, and the Get HQ on Board playbook. The regional leader usually has the evidence and not the language, so the argument arrives as a complaint and is filed as one. This session is for anyone whose last three escalations were answered with "let us look at it globally". Members leave with the same case written three ways — cost, risk, growth — and the version that gets a meeting.',
  ],
  [
    'C2',
    '24 February 2027',
    'The mandate is smaller than the job: how to measure the gap and ask for the rest',
    'Papers behind it: A Mandate Too Small, and How to Give a China Head a Job That Can Be Done. Most China roles are written at headquarters for a market nobody in the room has run, so the person appointed is accountable for an outcome the role does not authorise. This session is for executives who have already discovered that. Members map their own mandate against their own accountabilities and leave with the specific delegation to request.',
  ],
  [
    'C3',
    '31 March 2027',
    'Who actually decides for China: mapping decision rights between the region and the centre',
    'Paper behind it: Who Decides for China. Companies describe one decision process and operate three, and the map in the org chart is not the map anyone uses. This session is for executives who cannot say where a decision stops without checking. Members draw their real decision map — names, not boxes — and identify the two places where authority can be moved without a reorganisation.',
  ],
  [
    'C4',
    '28 April 2027',
    'The local clock and the authorised clock run at different speeds: how to compress the gap',
    'Papers behind it: The China Clock / The China Shock. The problem is not that China is fast and the West is slow; it is that feedback arrives in weeks and authorisation returns in quarters, and capital review and policy events reset the assumptions in between. This session is for executives whose market moves faster than their approval cycle. Members cost the gap on their own decisions and leave with the pre-agreed trigger that lets a decision stand without returning to committee.',
  ],
  [
    'C5',
    '26 May 2027',
    'Why China leaders leave, what the company loses, and the seat nobody fills',
    'Papers behind it: China Leadership Exits, and The Convenient Empty Seat. Departures are read as individual failures and recorded as such, so the pattern behind them is never priced. This session is for the executive who is either the person leaving or the person inheriting the vacancy. Members leave with the succession arithmetic for their own team, written down, and a named successor with a date.',
  ],
  [
    'C6',
    '30 June 2027',
    'What six months changed, and how to say it to a board that has never been to the market',
    'Papers behind it: The Gravitas Shift, and each member’s own January page. At the first meeting everyone writes what they expect to move by June; by the last, the evidence exists and the audience does not. This session is for the same twenty people, closing the season in front of a board-level argument rather than a status update. It is the only meeting that requires having attended the first, and it is where the association becomes a record rather than a conversation.',
  ],
] as const;

/** Six ways to take part, each stated as what it is and who it suits. */
const fees = [
  [
    'Associate, free',
    'The single page every session is built around: four rows, one decision, who signs it, what waiting costs. You can request it without joining the programme, and keep it either way.',
    'Free',
  ],
  [
    'Correspondent',
    'A recording of one session, chaptered, sent a week after the live date. For executives who cannot attend at 16:00 Hong Kong time, or who want to pass one session to a colleague.',
    '1,480',
  ],
  [
    'Member',
    'A seat in one live session, one of twenty, one per company. For a decision you want examined in the room rather than on a recording.',
    '5,800',
  ],
  [
    'Company member',
    'Four consecutive sessions for up to ten people from one company, with the page defended three times across the four. For a leadership team that needs to agree among itself before it argues upward.',
    '24,000',
  ],
  [
    'Private session',
    'Ninety minutes, closed, with the two people who actually sign: one in China, one at headquarters. For a decision that has already failed to clear once.',
    '45,000',
  ],
  [
    'Patron',
    'Monthly access for twelve months outside the public programme, capped at three companies so the time is real. For a company that wants the argument rehearsed before it is made.',
    '220,000',
  ],
] as const;

/** Five parts of the job, five working sessions each; every one produces a document. */
const classes = [
  [
    '1',
    'Money: what the China result contains, and who is allowed to change it',
    'Working group on how a country profit is built and where the split is decided, built on Who Decides for China and Designed to Fail. Each session ends with a one-page split of your own numbers that headquarters recognises. For finance directors and country managers asked for margin they cannot explain.',
  ],
  [
    '2',
    'Authority: how to be heard upward without becoming the problem',
    'Working group on influence, built on Get HQ to Listen, the Get HQ on Board playbook and A Mandate Too Small. Each session ends with one escalation rewritten in the language of the person who has to sign it. For executives whose case is right and whose argument keeps failing.',
  ],
  [
    '3',
    'Capability: what actually transfers, and what only looks transferred',
    'Working group on capability transfer and localisation, built on The Peyrefitte Test and China Position. Each session ends with two lists: what the local organisation can now do alone, and what it cannot. For leaders told to localise, or told they are not localising fast enough.',
  ],
  [
    '4',
    'People: who you cannot afford to lose, and the seat left open on purpose',
    'Working group on succession and retention, built on China Leadership Exits, The Convenient Empty Seat and Wisdom Needs Younger Company. Each session ends with a named successor, a date and the reason the vacancy has stayed convenient. For leaders whose risk sits with two or three people and who have not written it down.',
  ],
  [
    '5',
    'Career and presence: what the role costs, and how it is read in the room',
    'Working group on career and board presence, built on The Gravitas Shift, Leadership Across Cultures and the Cultural Intelligence material. Each session ends with a written case for the next role and a rehearsal of it in front of the group. For executives deciding whether to stay another cycle, and what to be seen as if they do.',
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
            The Council: an association of regional leaders who bridge China and the rest of the
            world, meeting six times in 2027
          </h1>
          <p style={{ ...body, fontSize: 19, maxWidth: 720, color: DS.text }}>
            The Council is an association of the people who hold a China result for a company based
            somewhere else: country managers, regional vice presidents, finance directors,
            expatriate executives whose role is being localised while they are still in it. It is
            not a course — there is no faculty, no certificate, no alumni status and nothing to
            graduate from; the members are the material and the association is the room. It exists
            because these leaders are hired to defend a number and then held to a second job,
            changing the business, which they are not permitted to do alone. It solves the isolation
            of that position: twenty people in the same seat, six meetings a year, one decision
            each, and nobody in the room selling anything.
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

      {/* ── What this is ───────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>What this is, and what it is not</span>
          <h2 style={h2}>An association of regional leaders, not a course, not a contact list, not a consultancy</h2>
          <p style={body}>
            The Council is a standing association rather than a programme with a start and an end:
            members join for a season, and the meeting in June is the same room as the meeting in
            January. It is not a course — there is no faculty, no curriculum to complete, no
            certificate, no alumni status, and no claim to be a school. It is not a contact list
            either: the room is capped at twenty, one person per company, so that every place
            carries a live decision and nobody is there to collect names. And it is not a
            consultancy: nothing is sold inside a meeting, no advice is given that is later
            invoiced, and no member is anyone's lead.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            What the association does is narrow and repeatable. It meets six times a year, once a
            month from January to June, for ninety minutes. It keeps working groups on the five
            parts of the job. And it keeps a record: what each member said would move, and what
            moved.
          </p>
        </div>
      </section>

      {/* ── Why it exists ──────────────────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>Why it exists</span>
          <h2 style={h2}>
            Because the person running China is hired to defend a number and then asked to change the business, and cannot do the second one alone
          </h2>
          <p style={body}>
            We meet these executives through our own work, in the interviews for the seats they
            hold and the seats they are leaving. The same geometry appears in almost every one: the
            result is in China, the signature is not, and the person in the middle has no peer group
            with whom to test an argument before making it. What follows is visible from outside —
            decisions that take nine weeks, teams too small to have a successor, roles localised
            around someone without a handover, expatriates deciding in year three whether to stay.
            None of that is a personal failing; it is what the position does to whoever holds it,
            which is why the first thing most of them ask for is not training but a room.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            A room with twenty people who all have the same problem is the only structure we have
            found that changes what they can do on the Monday after.
          </p>
        </div>
      </section>

      {/* ── Why now ────────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>Why now</span>
          <h2 style={h2}>Because the map these leaders were given no longer matches the ground they are standing on</h2>
          <p style={body}>
            For five centuries, and decisively for the last two hundred and fifty years, one part of
            the world set the terms — not only the money, but the standards underneath it: what a
            serious institution is, what progress looks like, which language a discovery is written
            in. That is moving now, in manufacturing, in technology, in trade, in demography, and it
            is moving inside a single career rather than across generations. The executives in these
            seats are the first who must read the new map while still being paid by the old one. That
            is why this is worth doing in 2027 and not in 2032, when the answer will be obvious and
            the advantage of having seen it early will be gone.
          </p>
          <p style={body}>
            The movement is already in the numbers. Foreign investment into China fell 2.4% in the
            ten months to October 2026, to RMB 606.9 billion, while investment into high-technology
            activities rose 31.3% and reached 41.7% of the total. The money did not leave the market;
            it reallocated inside it. At the same time the deals themselves changed shape: China
            carve-outs rose 169% by value, and in one year eight Chinese executives were appointed to
            China chief-executive seats that had been held by expatriates — a repair job advertised
            as a growth job.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            There are four honest responses to a map that no longer fits: fight it, ride it, bridge
            it, harvest it. This association is for the third. Its members are the people whose job
            is to stand between China and the rest of the world and make each side legible to the
            other — which is a skill, not a loyalty, and it can be practised.
          </p>
        </div>
      </section>

      {/* ── Why us ─────────────────────────────────────────── */}
      <section style={{ ...section, background: DS.bgAlt, borderTop: `1px solid ${DS.border}`, borderBottom: `1px solid ${DS.border}` }}>
        <div style={container}>
          <span style={eyebrow}>Why us, and what makes this one different</span>
          <h2 style={h2}>Because we sit in the room where these people are chosen, and we record what they tell us</h2>
          <p style={body}>
            LYC Partners is an executive search firm in Hong Kong, and the seats this association is
            built around are the ones we recruit: China country managers, regional vice presidents,
            China chief executives. We interview the candidates and the people who sign for them, so
            we hear the same decision described from both ends, usually in the same week. The
            material in the room comes from those conversations and from recorded ones we can point
            to — our panel on aligning headquarters with a China business, with Justin Sargent of
            NielsenIQ Asia-Pacific, Andy of Clariant Asia-Pacific and Howard of NTF, and the Leaders
            in Motion conversations. We are not a school, we claim no affiliation with one, and
            nothing is sold inside the room; our qualification is access, and our discipline is that
            everything said is recorded and attributed.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            That is also the difference from a business-school programme, which is the nearest thing
            on the shelf. A school gives you a faculty and a certificate. This gives you the twenty
            people who are currently doing the job, and their names are on the record.
          </p>
        </div>
      </section>

      {/* ── Why an association ─────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>Why an association, and why this one</span>
          <h2 style={h2}>Chambers organise companies, schools teach management, and nobody organises the person in between</h2>
          <p style={body}>
            The chambers of commerce — American, French, Benelux, Swedish — organise companies:
            advocacy, market access, a room where members meet each other. Business schools teach
            management as a discipline: functions, frameworks, a credential at the end. Neither
            organises the individual whose job is to translate between a China operation and a
            foreign head office, and neither treats that translation as a skill to be researched and
            taught. That role is learned empirically, by doing it and by getting it wrong in public,
            with no shared vocabulary, no published evidence and no peers to test an argument
            against. The Council exists to make it a discipline: papers published, meetings recorded,
            a standard of practice stated, and twenty people who hold each other to it.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            So it borrows the chamber's form rather than the school's: members, a season, standing
            working groups, published research, and a stated standard. A chamber is judged by who
            belongs to it and what it can say on their behalf; this is judged by whether its members
            can move a decision that was stuck before they joined.
          </p>
        </div>
      </section>

      {/* ── What a session is ──────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <span style={eyebrow}>How a meeting runs</span>
          <h2 style={h2}>Ninety minutes on one decision, argued by two people who have made it before</h2>
          <p style={body}>
            Each meeting takes one decision that is stuck in most companies operating in China:
            how the profit is split, who may move a price, who signs locally, how long an approval
            is allowed to take. Two members who have made that decision argue opposite sides of it
            for the first half, and a guest who has made it badly says what it cost. The
            disagreement is the material — not a slide, not a framework, not a certificate.
          </p>
          <p style={body}>
            In the second half each member puts their own stalled decision on the table and
            defends it against the room. You leave with a written review of your page within 48
            hours, and a version of the argument you can send to the person who has to sign it.
            The member whose decision it is keeps the page; the association keeps the record.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            The discipline is borrowed from a business-school executive programme — the same people
            each month, real cases rather than case studies, work done on your own numbers — but the
            object is different. A school sells a place on a course and a certificate at the end.
            This is an association: you join it, you do not graduate from it, and what you carry out
            is a decision that moved.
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
          <span style={eyebrow}>The six meetings of the 2027 season</span>
          <h2 style={h2}>Six meetings, six decisions, each one complete on its own</h2>
          <p style={body}>
            You can enter at any month; each meeting stands alone except the last, which compares
            what members predicted in January with what actually moved. Every meeting is built on a
            paper we have published, named under the title, so the argument exists in writing before
            anyone enters the room and can be read in advance by a member's own headquarters.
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
          <span style={eyebrow}>The working groups: twenty-five sessions a year</span>
          <h2 style={h2}>Five working groups, one for each part of the job, and every session ends with a document you can send</h2>
          <p style={body}>
            Between and beyond the six meetings, the association works in five standing groups, one
            for each part of the job. Each group has five sessions a year and each session produces
            something a member can send: a number, a map, two lists, a name and a date, a written
            case. Every group is built on a published paper rather than on opinion, and the papers
            are the ones we have already written and can hand over — the two HQ papers, the mandate
            papers, the decision-rights paper, the clock, the exits and the empty seat, the
            Peyrefitte test, the gravitas brief, the cultural-intelligence work.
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
          <span style={eyebrow}>Membership · Hong Kong dollars · provisional until 6 January 2027</span>
          <h2 style={h2}>Six forms of membership, each stated as what you get and who it suits</h2>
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
