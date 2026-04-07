export const theme = {
  surface: {
    page: 'bg-slate-950',
    card: 'bg-slate-900/70',
    border: 'border-slate-800',
    borderSoft: 'border-slate-700',
    bgSoft: 'bg-slate-900',
    bgMuted: 'bg-slate-800',
    hoverBgMuted: 'hover:bg-slate-800',
    bgSubtle: 'bg-slate-900/50',
    footerBg: 'bg-slate-950/95',
    muted: 'text-slate-400',
    mutedSoft: 'text-slate-500',
    placeholder: 'placeholder:text-slate-500',
    body: 'text-slate-300',
    text: 'text-slate-100',
    hoverText: 'hover:text-slate-100',
    rowDivider: 'border-slate-800/70',
    textDark: 'text-slate-950',
    focusBorderCyan: 'focus:border-cyan-400',
  },
  accent: {
    cyan: 'text-cyan-300',
    cyanStrong: 'text-cyan-400',
    cyanBg: 'bg-cyan-500/15',
    cyanBgSoft: 'bg-cyan-400/10',
    green: 'text-emerald-300',
    greenStrong: 'text-emerald-400',
    greenBg: 'bg-emerald-500/15',
    blue: 'text-blue-300',
    blueBg: 'bg-blue-400/10',
    yellow: 'text-amber-300',
    yellowBg: 'bg-amber-400/10',
    purple: 'text-purple-300',
    purpleBg: 'bg-purple-400/10',
    red: 'text-rose-300',
    redBg: 'bg-rose-400/10',
    teal: 'text-teal-300',
    tealBg: 'bg-teal-500',
    tealBgSoft: 'bg-teal-500/15',
    iconNeutral: 'text-slate-300',
    hoverCyan: 'hover:text-cyan-300',
    hoverRed: 'hover:text-rose-300',
    chartFill: 'fill-cyan-400',
    grayPill: 'bg-slate-700 text-slate-300',
  },
}

export const cardStyles =
  'rounded-xl border border-slate-800 bg-slate-900/70 shadow-sm shadow-black/20'

export const chartColors = {
  cyanMain: '#22d3ee',
  axis: '#94a3b8',
}

export const statusBadgeColors = {
  Success: `${theme.accent.greenBg} ${theme.accent.green}`,
  Pending: 'bg-amber-400/15 text-amber-300',
  Failed: 'bg-rose-400/15 text-rose-300',
  Active: theme.accent.green,
  Banned: theme.accent.red,
}

export const statusActionColors = {
  Success: statusBadgeColors.Success,
  Pending: statusBadgeColors.Pending,
  Failed: statusBadgeColors.Failed,
  Active: 'bg-emerald-400/15 text-emerald-300',
  Banned: 'bg-rose-400/15 text-rose-300',
}

export const statusDotColors = {
  Active: 'bg-emerald-400',
  Banned: 'bg-rose-400',
  default: 'bg-slate-500',
}

export const rolePillColors = {
  Admin: `${theme.accent.tealBgSoft} ${theme.accent.teal}`,
  User: theme.accent.grayPill,
}
