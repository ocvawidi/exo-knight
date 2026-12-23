"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createCheckpointRepository } from "../../lib/checkpoint/repository";
import type { CheckpointRecord, SessionRecord } from "../../lib/checkpoint/types";
import { MomentIllustrationPanel } from "./MomentIllustrationPanel";

export function MomentsConsole() {
  const repo = useMemo(() => createCheckpointRepository(), []); const [sessions, setSessions] = useState<SessionRecord[]>([]); const [selectedId, setSelectedId] = useState(""); const [checkpoints, setCheckpoints] = useState<CheckpointRecord[]>([]); const [error, setError] = useState("");
  useEffect(() => { let active = true; void (async () => { try { await repo.open(); const all = await repo.listSessions(); if (!active) return; setSessions(all); if (all[0]) { setSelectedId(all[0].id); setCheckpoints(await repo.listCheckpoints(all[0].id)); } } catch (e) { setError(e instanceof Error ? e.message : "Sesi lokal tidak dapat dimuat."); } })(); return () => { active = false; repo.close(); }; }, [repo]);
  const selected = sessions.find(session => session.id === selectedId);
  async function changeSession(id: string) { setSelectedId(id); setCheckpoints(id ? await repo.listCheckpoints(id) : []); }
  if (error) return <main className="session-page"><div className="session-state error" role="alert">{error}</div></main>;
  return <main className="session-page"><header className="session-header"><div><Link className="back-link" href="/sessions">← ALL SESSIONS</Link><p className="session-eyebrow">STAGE 2</p><h1>Moment <em>gallery</em></h1><p className="session-lede">Pilih checkpoint lokal, tinjau prompt, lalu minta satu ilustrasi yang tetap berstatus PROPOSED.</p></div></header>{sessions.length === 0 ? <div className="session-state"><strong>Belum ada sesi</strong><span>Buat sesi dan checkpoint terlebih dahulu.</span></div> : <><label htmlFor="moment-session">SESSION</label><select id="moment-session" value={selectedId} onChange={event => void changeSession(event.target.value)}>{sessions.map(session => <option key={session.id} value={session.id}>{session.title}</option>)}</select>{selected && <MomentIllustrationPanel session={selected} checkpoints={checkpoints} />}</>}</main>;
}
