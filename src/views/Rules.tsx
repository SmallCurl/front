import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';

const OptionalRules = () => {
  const [md, setMd] = useState<string>('');

  const loadOptionalRules = async () => {
    try {
      const file = await import('@/assets/rules/rules.md');
      const response = await fetch(file.default);
      const _md = await response.text();
      setMd(_md);
    } catch {
      return;
    }
  };

  useEffect(() => {
    loadOptionalRules();
  }, []);

  if (!md.trim()) return null;

  return (
    <ReactMarkdown
      className='markdown-content'
      remarkPlugins={[gfm]}
      components={{
        h1({ children }) {
          return <h1 className='text-cTertiary font-semibold text-4xl mt-10'>{children}</h1>;
        },
        h2({ children }) {
          return <h2 className='text-cTertiary text-3xl mt-8'>{children}</h2>;
        },
        h3({ children }) {
          return <h3 className='text-cTertiary text-2xl mt-6'>{children}</h3>;
        },
        h4({ children }) {
          return <h4 className='text-cTertiary text-xl mt-4'>{children}</h4>;
        },
        table({ children }) {
          return (
            <table className='table w-auto bg-cSecondary shadow-xl mt-6 text-md mb-6'>{children}</table>
          );
        },
      }}
    >
      {md}
    </ReactMarkdown>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className='mt-10'>
    <h2 className='text-cTertiary text-3xl font-semibold border-b border-cTertiary/30 pb-2 mb-4'>{title}</h2>
    {children}
  </section>
);

export const Rules = () => {
  return (
    <div className='max-w-4xl'>
      <h1 className='text-cTertiary font-semibold text-4xl mb-6'>UMCS AD CTF 2026 — Rules</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div className='text-emerald-300 flex flex-col gap-3 bg-cSecondary/80 border border-emerald-500/30 rounded-lg shadow-xl p-4 ring-1 ring-emerald-500/10'>
          <h3 className='uppercase text-xl font-bold tracking-wide text-emerald-400'>Teams are allowed to</h3>
          <ul className='list-disc list-inside w-full space-y-2 text-slate-200'>
            <li>
              Do whatever they want within their <strong className='text-emerald-200'>network segment</strong>. Most
              likely the team would like to patch vulnerabilities in their services or block exploitation of
              vulnerabilities.
            </li>
            <li>
              Attack other teams. <span className='text-emerald-400/90'>Didn&apos;t expect that, huh?</span>
            </li>
          </ul>
        </div>
        <div className='text-rose-200 flex flex-col gap-3 bg-cSecondary/80 border border-rose-500/35 rounded-lg shadow-xl p-4 ring-1 ring-rose-500/10'>
          <h3 className='uppercase text-xl font-bold tracking-wide text-rose-400'>Teams are prohibited to</h3>
          <ul className='list-disc list-inside w-full space-y-2 text-slate-200'>
            <li>Filter out network traffic coming from other teams.</li>
            <li>
              Generate excessive amounts of traffic that pose a threat to network stability of{' '}
              <strong className='text-rose-300'>organizers&apos; facilities</strong>.
            </li>
            <li>
              Generate excessive amounts of traffic that pose a threat to network stability of any other team.
            </li>
            <li>Attack teams outside of the VPN.</li>
            <li>Attack the game infrastructure operated by organizers.</li>
          </ul>
        </div>
      </div>

      <div className='mt-8 rounded-lg border-l-4 border-cTertiary bg-cTertiary/5 p-4 text-slate-200'>
        <p className='font-medium text-cTertiary'>Important</p>
        <p className='mt-2'>
          The rules on this page may change as issues are raised. Organisers may update them at any time. It is not
          possible to list every rule and exception—when in doubt, use common sense or ask. The CTF is not about proving
          technological supremacy; it is about sharing experience, learning security together, and having fun.
        </p>
      </div>

      <Section title='Introduction'>
        <p className='text-slate-200 leading-relaxed'>
          The <strong className='text-cTertiary'>UMCS AD CTF 2026</strong> is a security competition for students who
          attended the <strong>CyberChallenge.IT</strong> training program. The competition follows the typical{' '}
          <strong>attack/defence</strong> format.
        </p>
        <div className='mt-4 rounded-md bg-amber-500/10 border border-amber-500/40 px-4 py-3 text-amber-100'>
          <p className='font-semibold text-amber-300'>Final round</p>
          <p className='mt-1 text-slate-200'>
            This is the <strong>final round</strong>—only <strong>selected teams</strong> that qualified advance to this
            stage. Participation here is by invitation after earlier rounds.
          </p>
        </div>
      </Section>

      <Section title='Schedule'>
        <p className='text-slate-200 mb-4'>
          The contest runs on <strong className='text-cTertiary'>27 June</strong>,{' '}
          <strong>9:00am–7:30pm</strong>. The main CTF is expected to last{' '}
          <strong>eight hours</strong>. Detailed timings:
        </p>
        <div className='overflow-x-auto rounded-lg border border-slate-600/50'>
          <table className='table w-full bg-cSecondary text-slate-200'>
            <thead>
              <tr className='bg-cPrimary/80 text-cTertiary uppercase text-sm'>
                <th className='whitespace-nowrap'>Time</th>
                <th>Activity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className='font-mono text-sm whitespace-nowrap'>9:00am – 10:00am</td>
                <td>
                  Access to VMs is granted, but the <strong>network is closed</strong>. Use this hour to analyse
                  services before attacks begin.
                </td>
              </tr>
              <tr>
                <td className='font-mono text-sm whitespace-nowrap'>10:00am – 4:00pm</td>
                <td>
                  <strong>Network open</strong>. Flags are dispatched by the gameserver; submit flags to score.
                </td>
              </tr>
              <tr>
                <td className='font-mono text-sm whitespace-nowrap'>4:00pm</td>
                <td>
                  <strong>WRAP UP</strong>.
                </td>
              </tr>
              <tr className='border-b-0'>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title='Network and setup'>
        <div className='space-y-4 text-slate-200 leading-relaxed'>
          <p>
            The game is played in the <code className='text-cTertiary bg-black/40 px-1.5 py-0.5 rounded'>10.10.0.0/16</code>{' '}
            subnet. Each team has a vulnerable machine at{' '}
            <code className='text-cTertiary bg-black/40 px-1.5 py-0.5 rounded'>10.80.&lt;team_id&gt;.2</code>. Player
            machines on the game network use{' '}
            <code className='text-cTertiary bg-black/40 px-1.5 py-0.5 rounded'>
              10.60.&lt;team_id&gt;.3 – 10.10.&lt;team_id&gt;.6
            </code>
            . VMs are also reachable as <code className='text-cTertiary bg-black/40 px-1.5 py-0.5 rounded'>umcs-&lt;team_id&gt;</code>{' '}
            via DNS.
          </p>
          <p>
            Vulnerable VMs are hosted by organisers (roughly <strong>4 cores / 8GB RAM / 30GB disk</strong>, standard
            Linux). The <strong>gameserver</strong> dispatches flags, checks service integrity, hosts the scoreboard,
            and updates scores. Attack other teams&apos; VMs for flags; submit them to the organisers&apos; flag service.
            Defend your services. You may do whatever you want <strong>within your segment</strong>.
          </p>
          <p className='rounded-md bg-sky-500/10 border border-sky-500/30 px-3 py-2 text-slate-200'>
            <strong className='text-sky-300'>Internet & bandwidth</strong> — Internet is allowed for installing software
            on VMs and laptops. The venue is a <strong>museum</strong>; bandwidth is limited. Pre-install tools, avoid
            large downloads during the game, and avoid routing attacks through heavy remote infrastructure (e.g. large
            cloud instances)—they are not required to do well.
          </p>
          <p className='rounded-md bg-rose-500/10 border border-rose-500/30 px-3 py-2'>
            <strong className='text-rose-300'>Broken VM</strong> — If you break your vulnbox, organisers can only{' '}
            <strong>reset it to the original image</strong>. Back up exploits, tools, and patches.
          </p>
          <p>
            Organisers may deploy <strong>SSH backup keys</strong> on vulnboxes. You may remove them, but that makes
            hotfixes harder. Legitimate public keys will be announced in the rules.
          </p>
        </div>
      </Section>

      <Section title='Scoring'>
        <p className='text-slate-200 leading-relaxed mb-4'>
          The game proceeds in <strong>rounds (ticks)</strong> of <strong>300 seconds</strong>. Each round, a bot places
          new flags and checks services (including retrieving flags through legitimate access).
        </p>
        <p className='text-slate-200 leading-relaxed mb-6'>
          Your score comes from <strong>attacking</strong>, <strong>defending</strong>, and keeping services{' '}
          <strong>up</strong>. Total score is the sum over services; each service combines three components:
        </p>
        <ul className='list-disc list-inside text-slate-200 space-y-2 mb-6'>
          <li>
            <strong className='text-cTertiary'>Offense</strong> — Points for flags captured from others and submitted
            within validity.
          </li>
          <li>
            <strong className='text-cTertiary'>Defense</strong> — Points for preventing others from capturing your flags.
          </li>
          <li>
            <strong className='text-cTertiary'>SLA</strong> — Points for availability and correct behaviour of your
            services.
          </li>
        </ul>

        <h3 className='text-cTertiary text-xl font-semibold mt-6 mb-2'>Formulas (pseudocode)</h3>
        <div className='space-y-4'>
          <div>
            <p className='text-slate-300 text-sm font-semibold mb-1'>Offense</p>
            <pre className='bg-black/50 border border-slate-600/50 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm text-emerald-200/90'>
              <code>{`offense = count(flags_captured_by[team])
for flag in flags_captured_by[team]:
    offense += (1 / count(all_captures_of[flag]))`}</code>
            </pre>
          </div>
          <div>
            <p className='text-slate-300 text-sm font-semibold mb-1'>Defense</p>
            <pre className='bg-black/50 border border-slate-600/50 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm text-sky-200/90'>
              <code>{`defense = 0
for flag in flags_owned_by[team]:
    defense -= sqrt(count(all_captures_of[flag]))`}</code>
            </pre>
          </div>
          <div>
            <p className='text-slate-300 text-sm font-semibold mb-1'>SLA</p>
            <pre className='bg-black/50 border border-slate-600/50 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm text-amber-200/90'>
              <code>{`sla = count(ticks_with_status['up']) * sqrt(count(teams))`}</code>
            </pre>
          </div>
          <div>
            <p className='text-slate-300 text-sm font-semibold mb-1'>Total score</p>
            <pre className='bg-black/50 border border-slate-600/50 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm text-slate-200'>
              <code>{`total = 0
for service in services:
    total += offense[service] + defense[service] + sla[service]`}</code>
            </pre>
          </div>
        </div>

        <p className='text-slate-200 mt-6 leading-relaxed'>
          The scoreboard shows offense, defense, and SLA per service, total score, conquered and lost flags, service
          status, and the timestamp of the last check.
        </p>

        <h3 className='text-cTertiary text-xl font-semibold mt-6 mb-3'>Service status values</h3>
        <ul className='list-disc list-inside text-slate-200 space-y-2'>
          <li>
            <code className='text-emerald-300'>up</code> — Service online and behaves as expected.
          </li>
          <li>
            <code className='text-amber-300'>corrupt</code> — Service may be offline or broken (e.g. bad patch), or the
            checker could not confirm a valid flag.
          </li>
          <li>
            <code className='text-slate-400'>not checked</code> — The gameserver checker has not verified this service
            yet.
          </li>
        </ul>
        <p className='text-slate-300 mt-4 text-sm border-l-2 border-cQuaternary pl-3'>
          Many failures map to <strong>corrupt</strong>; the scoreboard will not give extra detail. Restore from backup
          (before patching) and wait for the next checks—watch for <code className='text-emerald-300'>up</code> again.
        </p>
      </Section>

      <h2 className='text-cTertiary text-3xl font-semibold mt-12 mb-4'>Submit a flag</h2>
      <div className='mt-2 bg-cSecondary text-slate-200 shadow-2xl drop-shadow-2xl p-3 rounded-md border border-slate-600/40'>
        <pre>
          <code className='text-xs lg:text-base break-all'>
            curl -s -H &apos;X-Team-Token: your_token&apos; -X PUT -d \<br />
            &apos;[&quot;PNFP4DKBOV6BTYL9YFGBQ9006582ADC=&quot;]&apos; \<br />
            {import.meta.env.VITE_BACKEND ?? `http://${document.location.hostname}`}/flags | jq .
          </code>
        </pre>
      </div>

      <OptionalRules />
    </div>
  );
};
