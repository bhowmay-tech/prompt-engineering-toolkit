export function renderTemplate(template, vars = {}) {
  const missing = [];
  const rendered = String(template || '').replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, k) => {
    if (vars[k] === undefined || vars[k] === '') { missing.push(k); return '{{' + k + '}}'; }
    return String(vars[k]);
  });
  return { rendered, missing };
}
export function estimateTokens(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  const chars = String(text || '').length;
  return Math.max(0, Math.round(Math.max(words * 1.33, chars / 4)));
}
export function evaluatePrompt(prompt) {
  const p = String(prompt || '').trim();
  if (!p) throw new Error('Prompt text is required');
  const checks = [
    { key: 'Role / Persona', score: /\b(you are|act as|senior|expert|architect|engineer|analyst)\b/i.test(p) ? 20 : 6 },
    { key: 'Clear Objective', score: /\b(summarize|design|build|analyze|compare|extract|generate|explain|list|review)\b/i.test(p) ? 20 : 8 },
    { key: 'Output Format', score: /\b(json|markdown|table|bullet|steps|schema|numbered|format)\b/i.test(p) ? 20 : 5 },
    { key: 'Constraints / Guardrails', score: /\b(must|do not|never|avoid|limit|concise|only|max|at most|words|strict)\b/i.test(p) ? 20 : 4 },
    { key: 'Context / Examples', score: /\b(context|example|given|input|audience|tone|for instance)\b/i.test(p) ? 20 : 6 },
  ];
  const total = checks.reduce((s, c) => s + c.score, 0);
  const tokens = estimateTokens(p);
  const tips = checks.filter((c) => c.score < 15).map((c) => `Strengthen "${c.key}" with explicit instructions.`);
  return { totalScore: total, grade: total >= 85 ? 'A' : total >= 70 ? 'B' : total >= 50 ? 'C' : 'D', tokens, estCostUsd: Number(((tokens / 1000) * 0.002).toFixed(6)), checks, tips };
}
export function comparePrompts(a, b, vars = {}) {
  const rA = renderTemplate(a, vars); const rB = renderTemplate(b, vars);
  const eA = evaluatePrompt(rA.rendered); const eB = evaluatePrompt(rB.rendered);
  return { variantA: { ...eA, missing: rA.missing, rendered: rA.rendered }, variantB: { ...eB, missing: rB.missing, rendered: rB.rendered }, winner: eA.totalScore === eB.totalScore ? 'Tie' : eA.totalScore > eB.totalScore ? 'Variant A' : 'Variant B' };
}