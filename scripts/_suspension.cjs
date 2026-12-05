// Suspension facts per bike (data/keywords/suspension.json) and the test used by the keyword scripts and the gate.
const types = require('../data/keywords/suspension.json').bikes;
const FULL = /fully|full[ -]?susp|suspendu|vollgefedert|vollfederung|doppelt gefedert/;
const HARD = /hard[ -]?tail|semi[ -]?rigide/;
const conflicts = (slug, keyword) => {
  const full = FULL.test(keyword), hard = HARD.test(keyword);
  if (!full && !hard) return false;
  const t = types[slug];
  if (!t) return false;
  return (full && t !== 'full') || (hard && t !== 'hardtail');
};
// a bike with no recorded type may not receive a suspension keyword at all
const unproven = (slug, keyword) => (FULL.test(keyword) || HARD.test(keyword)) && !types[slug];
module.exports = { types, FULL, HARD, conflicts, unproven };
