import React, { useState } from 'react';
import { FieldType, PanelProps } from '@grafana/data';
import { anomalies, forecast, linearFit } from './analysis';

export interface Options {
  studentName: string;
  color: string;
  mode: 'line' | 'bars';
  sensitivity: number;
  steps: number;
}

const fmt = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });

export function InsightPanel({ data, options, width, height }: PanelProps<Options>) {
  const [active, setActive] = useState<number | null>(null);
  const credit = <div style={{ fontWeight: 600 }}>Developed by {options.studentName}</div>;

  const frame = data.series.find((f) => f.fields.some((x) => x.type === FieldType.number));
  const field = frame?.fields.find((x) => x.type === FieldType.number);
  const timeField = frame?.fields.find((x) => x.type === FieldType.time);
  const points = field
    ? Array.from(field.values as ArrayLike<number | null>)
        .map((v, i) => ({ v, t: timeField?.values[i] as number | undefined }))
        .filter((p): p is { v: number; t: number | undefined } => Number.isFinite(p.v))
    : [];

  if (!points.length) {
    return (
      <div style={{ width, height, padding: 8 }}>
        {credit}
        <p>No numeric data. Pick a query that returns a number column.</p>
      </div>
    );
  }

  const values = points.map((p) => p.v);
  const odd = new Set(anomalies(values, options.sensitivity));
  const next = forecast(values, options.steps);
  const all = [...values, ...next];
  const min = all.reduce((a, b) => Math.min(a, b), options.mode === 'bars' ? 0 : Infinity);
  const max = all.reduce((a, b) => Math.max(a, b), options.mode === 'bars' ? 0 : -Infinity);

  const compact = height < 160;
  const h = Math.max(height - (compact ? 24 : 72), 20);
  const pad = 8;
  const x = (i: number) => pad + (i * (width - 2 * pad)) / Math.max(all.length - 1, 1);
  const y = (v: number) => pad + (1 - (v - min) / (max - min || 1)) * (h - 2 * pad);
  const path = (list: number[], from: number) => list.map((v, i) => `${i ? 'L' : 'M'}${x(from + i)},${y(v)}`).join('');
  const bar = Math.max(((width - 2 * pad) / all.length) * 0.7, 1);
  const slope = linearFit(values).slope;
  const shown = active !== null && active < values.length ? active : values.length - 1;
  const when = points[shown].t;

  return (
    <div style={{ width, height, overflow: 'hidden' }}>
      {credit}
      {!compact && (
        <div style={{ fontSize: 12 }}>
          {when !== undefined && `${new Date(when).toLocaleString()}: `}
          <b>{fmt(values[shown])}</b>
          {odd.has(shown) && ' (anomaly)'}
          <br />
          Trend {slope > 0 ? 'rising' : slope < 0 ? 'falling' : 'flat'}, {odd.size} anomalies
          {next.length > 0 && `, forecast ${fmt(next[next.length - 1])}`}
        </div>
      )}
      <svg width={width} height={h} role="img" aria-label="Values with anomalies and forecast" onMouseLeave={() => setActive(null)}>
        {options.mode === 'line' ? (
          <path d={path(values, 0)} fill="none" stroke={options.color} strokeWidth={2} />
        ) : (
          values.map((v, i) => (
            <rect key={i} x={x(i) - bar / 2} width={bar} y={Math.min(y(v), y(0))} height={Math.abs(y(v) - y(0))} fill={options.color} />
          ))
        )}
        {next.length > 0 && (
          <path d={path([values[values.length - 1], ...next], values.length - 1)} fill="none" stroke={options.color} strokeWidth={2} strokeDasharray="5 4" />
        )}
        {values.map((v, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={y(v)}
            r={i === active ? 6 : odd.has(i) ? 4 : 3}
            fill={odd.has(i) ? '#e0454f' : options.color}
            opacity={odd.has(i) || i === active ? 1 : 0}
            pointerEvents="all"
            onMouseEnter={() => setActive(i)}
          />
        ))}
      </svg>
    </div>
  );
}
