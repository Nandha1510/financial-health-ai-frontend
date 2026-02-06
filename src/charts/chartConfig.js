// Simple generator for sample chart data
export function sampleForecast(start = 1000, months = 6) {
  const out = [];
  let v = start;
  for (let i = 0; i < months; i++) {
    v = Math.round(v * (1 + (Math.random() - 0.4) * 0.1));
    out.push({ month: `M${i + 1}`, value: v });
  }
  return out;
}

export default { sampleForecast };
