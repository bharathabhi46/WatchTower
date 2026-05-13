export const buildTextReport = (scan) => {
  const lines = [
    'WatchTower Fraud Analysis Report',
    `Generated: ${new Date().toISOString()}`,
    '',
    `Type: ${scan.type}`,
    `Category: ${scan.category}`,
    `Risk Score: ${scan.riskScore}/100`,
    `Verdict: ${scan.verdict}`,
    '',
    'Content:',
    scan.content,
    '',
    'Suspicious Signals:',
    ...scan.signals.map((signal) => `- ${signal}`),
    '',
    'AI Explanation:',
    scan.explanation,
    '',
    'Safety Suggestions:',
    ...scan.suggestions.map((suggestion) => `- ${suggestion}`)
  ];

  return `${lines.join('\n')}\n`;
};
