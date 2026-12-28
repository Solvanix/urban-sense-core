type Metric = { label: string; value: string | number };
export function WorkspaceMetrics({ title, scope, primary, secondary }: {
  title: string; scope: string; primary: Metric; secondary: Metric[];
}) {
  return <section className="workspace-metrics" aria-label={title}>
    <h3>{title}</h3><p className="workspace-scope">{scope}</p>
    <dl className="workspace-metric-grid">
      <div className="workspace-primary-metric"><dt>{primary.label}</dt><dd><bdi>{primary.value}</bdi></dd></div>
      <div className="workspace-secondary-metrics">
        {secondary.map(metric => <div className="workspace-secondary-metric" key={metric.label}><dt>{metric.label}</dt><dd><bdi>{metric.value}</bdi></dd></div>)}
      </div>
    </dl>
  </section>;
}
