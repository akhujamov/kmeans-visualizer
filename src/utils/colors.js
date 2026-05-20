export const CLUSTER_COLORS = [
  {
    name: 'Cyan',
    fill: '#22d3ee',
    stroke: '#06b6d4',
    glow: 'rgba(34, 211, 238, 0.5)',
    bg: 'rgba(34, 211, 238, 0.08)',
    line: 'rgba(34, 211, 238, 0.25)',
  },
  {
    name: 'Violet',
    fill: '#a78bfa',
    stroke: '#7c3aed',
    glow: 'rgba(167, 139, 250, 0.5)',
    bg: 'rgba(167, 139, 250, 0.08)',
    line: 'rgba(167, 139, 250, 0.25)',
  },
  {
    name: 'Rose',
    fill: '#fb7185',
    stroke: '#e11d48',
    glow: 'rgba(251, 113, 133, 0.5)',
    bg: 'rgba(251, 113, 133, 0.08)',
    line: 'rgba(251, 113, 133, 0.25)',
  },
  {
    name: 'Emerald',
    fill: '#34d399',
    stroke: '#059669',
    glow: 'rgba(52, 211, 153, 0.5)',
    bg: 'rgba(52, 211, 153, 0.08)',
    line: 'rgba(52, 211, 153, 0.25)',
  },
  {
    name: 'Amber',
    fill: '#fbbf24',
    stroke: '#d97706',
    glow: 'rgba(251, 191, 36, 0.5)',
    bg: 'rgba(251, 191, 36, 0.08)',
    line: 'rgba(251, 191, 36, 0.25)',
  },
  {
    name: 'Blue',
    fill: '#60a5fa',
    stroke: '#2563eb',
    glow: 'rgba(96, 165, 250, 0.5)',
    bg: 'rgba(96, 165, 250, 0.08)',
    line: 'rgba(96, 165, 250, 0.25)',
  },
  {
    name: 'Pink',
    fill: '#f472b6',
    stroke: '#db2777',
    glow: 'rgba(244, 114, 182, 0.5)',
    bg: 'rgba(244, 114, 182, 0.08)',
    line: 'rgba(244, 114, 182, 0.25)',
  },
  {
    name: 'Lime',
    fill: '#a3e635',
    stroke: '#65a30d',
    glow: 'rgba(163, 230, 53, 0.5)',
    bg: 'rgba(163, 230, 53, 0.08)',
    line: 'rgba(163, 230, 53, 0.25)',
  },
];

export const UNASSIGNED = {
  fill: '#475569',
  stroke: '#334155',
  glow: 'rgba(71, 85, 105, 0.3)',
  bg: 'rgba(71, 85, 105, 0.05)',
  line: 'rgba(71, 85, 105, 0.2)',
};

export const getColor = (index) =>
  index >= 0 && index < CLUSTER_COLORS.length ? CLUSTER_COLORS[index] : UNASSIGNED;
