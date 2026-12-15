import { playSectionClasses as css } from "millennium";
import { useEffect, useState } from "react";
import { PeopleIcon } from "./icon";
import {
  formatMinutes,
  getCachedPlaytime,
  isSteamApp,
  loadPlaytime,
  type Playtime,
} from "./playtime";

/** Wait before fetching, so flicking through the library doesn't send a request per game. */
const FETCH_DELAY_MS = 400;

function Stat({ label, minutes, hint }: { label: string; minutes: number; hint: string }) {
  if (minutes <= 0) return null;
  return (
    <div className={`${css.GameStat} ${css.Playtime}`} title={hint}>
      <div className={`${css.GameStatIcon} ${css.PlaytimeIcon}`}>
        <PeopleIcon />
      </div>
      <div className={css.GameStatRight}>
        <div className={css.PlayBarLabel}>{label}</div>
        <div className={css.PlayBarDetailLabel}>{formatMinutes(minutes)}</div>
      </div>
    </div>
  );
}

function PlaytimeStats({ appId }: { appId: number }) {
  const [playtime, setPlaytime] = useState<Playtime | undefined>(() => getCachedPlaytime(appId));

  useEffect(() => {
    if (getCachedPlaytime(appId)) return;

    let current = true;
    const timer = setTimeout(() => {
      loadPlaytime(appId)
        .then((loaded) => current && setPlaytime(loaded))
        .catch((e) => console.warn(`Could not load playtime for app ${appId}`, e));
    }, FETCH_DELAY_MS);

    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [appId]);

  if (!playtime) return null;
  return (
    <>
      <Stat
        label="Average player"
        minutes={playtime.average}
        hint="Average playtime of all players, estimated by SteamSpy"
      />
      <Stat
        label="Typical player"
        minutes={playtime.median}
        hint="Half of players have played more than this, half less. Estimated by SteamSpy"
      />
    </>
  );
}

/** Rendered by Steam in the library stats bar, through the patch in backend/main.lua. */
function AveragePlaytime({ overview }: { overview?: { appid: number } }) {
  const appId = overview?.appid;
  // Keyed, so switching games starts afresh instead of briefly showing the last game's numbers
  return isSteamApp(appId) ? <PlaytimeStats key={appId} appId={appId} /> : null;
}

export const statsBar = { AveragePlaytime };
