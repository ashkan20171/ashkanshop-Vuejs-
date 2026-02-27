export function gradientStyle(token) {
  // token examples: 'grad:midnight'
  const key = String(token || '').split(':')[1] || 'midnight'
  const map = {
    midnight: 'linear-gradient(135deg, rgba(15,23,42,.9), rgba(20,184,166,.35))',
    sand: 'linear-gradient(135deg, rgba(245,158,11,.25), rgba(15,23,42,.9))',
    mint: 'linear-gradient(135deg, rgba(20,184,166,.35), rgba(59,130,246,.22))',
    pearl: 'linear-gradient(135deg, rgba(255,255,255,.8), rgba(20,184,166,.22))',
    graphite: 'linear-gradient(135deg, rgba(2,6,23,.9), rgba(148,163,184,.25))',
    azure: 'linear-gradient(135deg, rgba(59,130,246,.35), rgba(15,23,42,.9))',
    coral: 'linear-gradient(135deg, rgba(244,63,94,.28), rgba(15,23,42,.9))',
    charcoal: 'linear-gradient(135deg, rgba(30,41,59,.95), rgba(20,184,166,.18))',
    cream: 'linear-gradient(135deg, rgba(251,191,36,.18), rgba(255,255,255,.7))',
    ice: 'linear-gradient(135deg, rgba(226,232,240,.75), rgba(59,130,246,.18))',
    clear: 'linear-gradient(135deg, rgba(148,163,184,.2), rgba(20,184,166,.16))'
  }
  return { backgroundImage: map[key] || map.midnight }
}
