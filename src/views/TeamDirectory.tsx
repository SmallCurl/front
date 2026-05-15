import { useEffect, useMemo, useState } from 'react';
import { useCtf } from '@/context';
import { PublicRESTManagerInstance } from '@/rest';
import { ICtfTeam } from '@/types';
import { ITeamDirectoryMeta, TEAM_DIRECTORY_META } from '@/config/teamDirectory';

export interface IDirectoryRow {
  id: number;
  name: string;
  ip: string;
  university: string;
  members: string[];
}

const displayTeamIp = (team: ICtfTeam, meta?: ITeamDirectoryMeta) => {
  const override = meta?.ip?.trim();
  if (override) return override;
  const ip = team.ip?.trim();
  if (ip) return ip;
  return `10.10.${team.id}.1`;
};

const buildRows = (apiTeams: ICtfTeam[]): IDirectoryRow[] => {
  const metaIds = Object.keys(TEAM_DIRECTORY_META).map(Number);
  const apiIds = apiTeams.map((t) => t.id);
  const ids = [...new Set([...metaIds, ...apiIds])].sort((a, b) => a - b);

  if (ids.length === 0) return [];

  const apiById = new Map(apiTeams.map((t) => [t.id, t]));

  return ids.map((id) => {
    const meta = TEAM_DIRECTORY_META[id];
    const api = apiById.get(id);
    const name = meta?.name?.trim() || api?.name?.trim() || `Team ${id}`;
    const ip = api ? displayTeamIp(api, meta) : meta?.ip?.trim() || `10.10.${id}.1`;
    return {
      id,
      name,
      ip,
      university: meta?.university?.trim() || '—',
      members: meta?.members?.filter((m) => m.trim()) ?? [],
    };
  });
};

export const TeamDirectory = () => {
  const { ctfTeams } = useCtf();
  const [apiTeams, setApiTeams] = useState<ICtfTeam[]>([]);

  useEffect(() => {
    if (ctfTeams.length > 0) {
      setApiTeams(ctfTeams);
      return;
    }
    let cancelled = false;
    PublicRESTManagerInstance.getTeams()
      .then((res) => {
        if (!cancelled) setApiTeams(res.data ?? []);
      })
      .catch(() => {
        if (!cancelled) setApiTeams([]);
      });
    return () => {
      cancelled = true;
    };
  }, [ctfTeams]);

  const rows = useMemo(() => buildRows(apiTeams), [apiTeams]);

  return (
    <div className='max-w-5xl'>
      <h1 className='text-cTertiary font-semibold text-4xl mb-2'>Team directory</h1>
      <p className='text-slate-400 mb-6 text-sm md:text-base'>
        Click a team name to view members. Names, universities, and rosters are configured for the final round; IP
        addresses come from the gameserver when available.
      </p>

      {rows.length === 0 ? (
        <p className='text-slate-300 rounded-lg border border-slate-600/50 bg-cSecondary/60 p-4'>
          No teams configured yet. Add entries in <code className='text-cTertiary'>src/config/teamDirectory.ts</code>.
        </p>
      ) : (
        <div className='overflow-x-auto rounded-lg border border-slate-600/50'>
          <table className='table w-full bg-cSecondary text-slate-200'>
            <thead>
              <tr className='bg-cPrimary/80 text-cTertiary uppercase text-sm'>
                <th className='w-14'>#</th>
                <th className='min-w-[10rem]'>Team name</th>
                <th className='whitespace-nowrap'>IP / vulnbox</th>
                <th>University</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className='font-mono text-slate-500 text-sm align-top'>{row.id}</td>
                  <td className='align-top'>
                    <details className='group'>
                      <summary className='cursor-pointer list-none font-semibold text-cTertiary hover:text-cQuaternary transition-colors [&::-webkit-details-marker]:hidden'>
                        <span className='inline-flex flex-wrap items-center gap-2'>
                          {row.name}
                          <span className='text-slate-500 text-xs font-normal normal-case'>(members)</span>
                        </span>
                      </summary>
                      {row.members.length > 0 ? (
                        <ul className='mt-2 ml-4 list-disc text-slate-300 text-sm space-y-1'>
                          {row.members.map((m, i) => (
                            <li key={`${row.id}-${i}`}>{m}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className='mt-2 ml-4 text-slate-500 text-sm italic'>Roster to be announced.</p>
                      )}
                    </details>
                  </td>
                  <td className='font-mono text-sm whitespace-nowrap align-top'>{row.ip}</td>
                  <td className='align-top'>{row.university}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
