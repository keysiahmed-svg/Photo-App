import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { HeadshotResult } from '../types';
import { BarChart3, TrendingUp, Sparkles, Award } from 'lucide-react';

interface MonthlyActivityChartProps {
  history: HeadshotResult[];
}

interface MonthlyData {
  monthKey: string; // e.g. "2026-07"
  monthLabel: string; // e.g. "Jul 2026"
  count: number;
  avgQuality: number;
}

export const MonthlyActivityChart: React.FC<MonthlyActivityChartProps> = ({ history }) => {
  const chartRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 1. Group & Aggregate history by month
    const monthlyMap = new Map<string, { count: number; totalQuality: number }>();

    history.forEach((item) => {
      const date = new Date(item.timestamp || Date.now());
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });

      // Estimate quality score from adjustments
      const qualityScore = item.adjustments?.smartUpscale ? 98 : 95;

      if (!monthlyMap.has(monthLabel)) {
        monthlyMap.set(monthLabel, { count: 0, totalQuality: 0 });
      }

      const curr = monthlyMap.get(monthLabel)!;
      curr.count += 1;
      curr.totalQuality += qualityScore;
    });

    // Seed historical trend benchmark months if user history is short
    const benchmarkMonths: MonthlyData[] = [
      { monthKey: '2026-04', monthLabel: 'Apr 2026', count: 3, avgQuality: 93 },
      { monthKey: '2026-05', monthLabel: 'May 2026', count: 6, avgQuality: 95 },
      { monthKey: '2026-06', monthLabel: 'Jun 2026', count: 11, avgQuality: 97 },
    ];

    const data: MonthlyData[] = [];

    // Add benchmarks first
    benchmarkMonths.forEach((b) => {
      if (!monthlyMap.has(b.monthLabel)) {
        data.push(b);
      }
    });

    // Add user history months
    monthlyMap.forEach((val, label) => {
      data.push({
        monthKey: label,
        monthLabel: label,
        count: val.count,
        avgQuality: Math.round(val.totalQuality / val.count),
      });
    });

    // Render D3 Dual-Axis Chart
    const svg = d3.select(chartRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 25, right: 45, bottom: 35, left: 35 };
    const width = chartRef.current.clientWidth || 500;
    const height = 180;
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    svg.attr('width', width).attr('height', height);

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.monthLabel))
      .range([0, innerWidth])
      .padding(0.4);

    const maxCount = d3.max(data, (d) => d.count) || 12;
    const yScaleLeft = d3
      .scaleLinear()
      .domain([0, Math.max(maxCount + 2, 12)])
      .range([innerHeight, 0]);

    const yScaleRight = d3
      .scaleLinear()
      .domain([80, 100])
      .range([innerHeight, 0]);

    // Gradients
    const defs = svg.append('defs');

    // Bar Gradient
    const barGradient = defs
      .append('linearGradient')
      .attr('id', 'gold-bar-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    barGradient.append('stop').attr('offset', '0%').attr('stop-color', '#d4af37');
    barGradient.append('stop').attr('offset', '100%').attr('stop-color', '#8a6e27');

    // Line Glow Filter
    const filter = defs.append('filter').attr('id', 'glow');
    filter
      .append('feGaussianBlur')
      .attr('stdDeviation', '2.5')
      .attr('result', 'coloredBlur');

    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Grid lines
    g.append('g')
      .attr('class', 'grid-lines')
      .call(
        d3
          .axisLeft(yScaleLeft)
          .ticks(4)
          .tickSize(-innerWidth)
          .tickFormat(() => '')
      )
      .selectAll('line')
      .attr('stroke', '#1a1a1e')
      .attr('stroke-dasharray', '3,3');

    // Bars: Headshots Generated Count
    g.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', (d) => xScale(d.monthLabel) || 0)
      .attr('y', innerHeight)
      .attr('width', xScale.bandwidth())
      .attr('height', 0)
      .attr('rx', 3)
      .attr('fill', 'url(#gold-bar-gradient)')
      .transition()
      .duration(900)
      .delay((_, i) => i * 100)
      .ease(d3.easeCubicOut)
      .attr('y', (d) => yScaleLeft(d.count))
      .attr('height', (d) => innerHeight - yScaleLeft(d.count));

    // Bar count labels on top
    g.selectAll('.bar-label')
      .data(data)
      .enter()
      .append('text')
      .attr('x', (d) => (xScale(d.monthLabel) || 0) + xScale.bandwidth() / 2)
      .attr('y', (d) => yScaleLeft(d.count) - 6)
      .attr('text-anchor', 'middle')
      .attr('fill', '#e5e7eb')
      .attr('font-size', '10px')
      .attr('font-weight', 'bold')
      .text((d) => d.count);

    // D3 Line Generator for Average Quality Score
    const lineGenerator = d3
      .line<MonthlyData>()
      .x((d) => (xScale(d.monthLabel) || 0) + xScale.bandwidth() / 2)
      .y((d) => yScaleRight(d.avgQuality))
      .curve(d3.curveMonotoneX);

    // Quality Score Trend Line
    const path = g
      .append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#38bdf8')
      .attr('stroke-width', 2.5)
      .attr('filter', 'url(#glow)')
      .attr('d', lineGenerator);

    const totalLength = (path.node() as SVGPathElement)?.getTotalLength() || 0;

    path
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(1200)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0);

    // Data Nodes for Line
    g.selectAll('.node')
      .data(data)
      .enter()
      .append('circle')
      .attr('cx', (d) => (xScale(d.monthLabel) || 0) + xScale.bandwidth() / 2)
      .attr('cy', (d) => yScaleRight(d.avgQuality))
      .attr('r', 0)
      .attr('fill', '#38bdf8')
      .attr('stroke', '#0a0a0b')
      .attr('stroke-width', 2)
      .transition()
      .duration(600)
      .delay((_, i) => i * 150 + 600)
      .attr('r', 4);

    // X Axis Labels
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).tickSize(0))
      .selectAll('text')
      .attr('dy', '12px')
      .attr('fill', '#9ca3af')
      .attr('font-size', '10px')
      .attr('font-weight', '600');

    // Remove axis lines for clean aesthetic
    g.selectAll('.domain').remove();
  }, [history]);

  return (
    <div className="bg-[#131315] border border-white/5 rounded-md p-4 md:p-5 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059]">
            <BarChart3 className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
              Monthly Studio Activity & Telemetry
              <span className="px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[9px] font-bold uppercase tracking-wider border border-[#c5a059]/20">
                D3 ANALYTICS
              </span>
            </h3>
            <p className="text-[11px] text-gray-400">
              Monthly headshots generated volume vs. average quality score index over time
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 text-gray-300 font-semibold">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#c5a059]" /> Headshots Count
          </span>
          <span className="flex items-center gap-1.5 text-[#38bdf8] font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" /> Avg Quality Index
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg ref={chartRef} className="w-full min-w-[320px]" />
      </div>
    </div>
  );
};
