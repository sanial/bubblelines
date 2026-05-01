import { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { EChartsOption } from 'echarts';

type Side = 'PUT' | 'CALL';
type Timeframe = '1D' | '1W' | '1M' | '3M';
const APP_FONT_FAMILY = '"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, sans-serif';

interface BubblePoint {
  ticker: string;
  side: Side;
  value: [number, number, number, number, number, string, Side];
  itemStyle: {
    color: string;
    borderColor: string;
    borderWidth: number;
    shadowBlur: number;
    shadowColor: string;
  };
  emphasis: {
    itemStyle: {
      color: string;
      borderColor: string;
      borderWidth: number;
      shadowBlur: number;
      shadowColor: string;
    };
  };
}

const trendLengthByFrame: Record<Timeframe, number> = {
  '1D': 64,
  '1W': 112,
  '1M': 180,
  '3M': 260
};

const bubbleSeed = [
  { ticker: 'NVDA', xRatio: 0.34, size: 128, pnl: 4200, side: 'CALL' as const },
  { ticker: 'TSLA', xRatio: 0.71, size: 118, pnl: -1800, side: 'PUT' as const },
  { ticker: 'MSFT', xRatio: 0.53, size: 86, pnl: 1320, side: 'CALL' as const },
  { ticker: 'SPY', xRatio: 0.61, size: 68, pnl: 240, side: 'CALL' as const },
  { ticker: 'AAPL', xRatio: 0.22, size: 58, pnl: 340, side: 'CALL' as const },
  { ticker: 'AMD', xRatio: 0.87, size: 52, pnl: 180, side: 'CALL' as const }
];

const buildTrend = (length: number): number[] => {
  const values: number[] = [82];

  for (let i = 1; i < length; i += 1) {
    const drift = Math.sin(i / 9) * 1.8;
    const pulse = Math.cos(i / 17) * 0.9;
    const jump = ((i * 37) % 11) / 10 - 0.5;
    values.push(Number((values[i - 1] + drift + pulse + jump).toFixed(2)));
  }

  return values;
};

const formatPnl = (value: number): string => {
  const sign = value >= 0 ? '+' : '-';
  return `${sign}$${Math.abs(value).toLocaleString()}`;
};

// Returns r/g/b only (no rgba wrapper) so we can compose opacity layers ourselves
const getBubbleRgb = (ticker: string, pnl: number): string => {
  if (ticker === 'MSFT') return '90, 108, 255';
  if (pnl >= 0)          return '31, 202, 162';
  return '235, 79, 92';
};

const BubbleAreaChart = (): JSX.Element => {
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [sideFilter, setSideFilter] = useState<'ALL' | Side>('ALL');

  const option: EChartsOption = useMemo(() => {
    const length = trendLengthByFrame[timeframe];
    const trend = buildTrend(length);

    const bubbles: BubblePoint[] = bubbleSeed
      .filter((entry) => sideFilter === 'ALL' || entry.side === sideFilter)
      .map((entry, idx) => {
        const x = Math.min(length - 4, Math.max(4, Math.round(entry.xRatio * length)));
        const anchor = trend[x];
        const y = Number((anchor + (idx % 2 === 0 ? 8 : -7)).toFixed(2));
        const exposure = Math.round(entry.size * 190 + (idx + 1) * 1200);
        const rgb = getBubbleRgb(entry.ticker, entry.pnl);
        const value: [number, number, number, number, number, string, Side] = [
          x,
          y,
          entry.size,
          entry.pnl,
          exposure,
          entry.ticker,
          entry.side
        ];

        return {
          ticker: entry.ticker,
          side: entry.side,
          value,
          // inner solid circle
          itemStyle: {
            color: `rgba(${rgb}, 0.55)`,
            borderColor: `rgba(${rgb}, 0.9)`,
            borderWidth: 2,
            shadowBlur: 0,
            shadowColor: 'transparent'
          },
          emphasis: {
            itemStyle: {
              color: `rgba(${rgb}, 0.65)`,
              borderColor: `rgba(${rgb}, 1)`,
              borderWidth: 2,
              shadowBlur: 0,
              shadowColor: 'transparent'
            }
          }
        };
      })
      .sort((a, b) => Number(a.value[0]) - Number(b.value[0]));

    const trailPoints = bubbles.map((point) => [point.value[0], point.value[1]]);
    const aggregate = bubbles.reduce((sum, point) => sum + point.value[3], 0);

    return {
      animationDuration: 900,
      animationEasing: 'cubicOut',
      textStyle: {
        fontFamily: APP_FONT_FAMILY
      },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 17, 36, 0.96)',
        borderColor: 'rgba(108, 126, 255, 0.4)',
        borderWidth: 1,
        textStyle: {
          color: '#e9efff',
          fontSize: 12,
          fontFamily: APP_FONT_FAMILY
        },
        formatter: (params: any): string => {
          if (params.seriesName === 'Portfolio Bubbles') {
            const [x, y, size, pnl, exposure, ticker, side] = params.value as [number, number, number, number, number, string, Side];
            return [
              `<strong>${ticker}</strong> (${side})`,
              `Node: ${x.toString().padStart(2, '0')}`,
              `Score: ${y.toFixed(2)}`,
              `Position Value: $${exposure.toLocaleString()}`,
              `24h P&L: ${formatPnl(pnl)}`,
              `Bubble Radius: ${size}`
            ].join('<br/>');
          }

          if (params.seriesName === 'Market Area') {
            return `Market Trend<br/>Node ${String(params.value[0]).padStart(2, '0')}: ${Number(params.value[1]).toFixed(2)}`;
          }

          return `Connection Node ${String(params.value[0]).padStart(2, '0')}<br/>${Number(params.value[1]).toFixed(2)}`;
        }
      },
      grid: {
        top: 30,
        right: 18,
        bottom: 36,
        left: 20,
        containLabel: true
      },
      xAxis: {
        type: 'value',
        min: 0,
        max: length,
        axisLabel: {
          show: true,
          color: 'rgba(140, 155, 210, 0.75)',
          fontSize: 10,
          fontFamily: APP_FONT_FAMILY,
          formatter: (val: number) => `T${Math.round(val)}`
        },
        axisLine: { lineStyle: { color: 'rgba(118, 133, 235, 0.2)' } },
        splitLine: { lineStyle: { color: 'rgba(90, 110, 220, 0.12)' } },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        scale: true,
        axisLabel: {
          show: true,
          color: 'rgba(140, 155, 210, 0.75)',
          fontSize: 10,
          fontFamily: APP_FONT_FAMILY,
          formatter: (val: number) => val.toFixed(1)
        },
        axisLine: { show: false },
        splitLine: { lineStyle: { color: 'rgba(90, 110, 220, 0.12)' } },
        axisTick: { show: false }
      },
      graphic: [
        {
          type: 'group',
          right: 16,
          top: 8,
          children: [
            {
              type: 'rect',
              shape: { width: 180, height: 30, r: 6 },
              style: { fill: 'rgba(14, 24, 54, 0.78)', stroke: 'rgba(122, 138, 243, 0.28)' }
            },
            {
              type: 'text',
              style: {
                x: 10,
                y: 20,
                fill: '#95a6d6',
                text: 'AGGREGATE P&L',
                font: `500 10px ${APP_FONT_FAMILY}`
              }
            },
            {
              type: 'text',
              style: {
                x: 106,
                y: 20,
                fill: aggregate >= 0 ? '#31d8a7' : '#ff8f8f',
                text: formatPnl(aggregate),
                font: `700 14px ${APP_FONT_FAMILY}`
              }
            }
          ]
        }
      ],
      series: [
        {
          name: 'Market Area',
          type: 'line',
          smooth: true,
          symbol: 'none',
          z: 1,
          lineStyle: {
            width: 2,
            color: 'rgba(71, 94, 225, 0.8)'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(48, 69, 197, 0.35)' },
              { offset: 1, color: 'rgba(22, 31, 66, 0.05)' }
            ])
          },
          data: trend.map((value, idx) => [idx, value])
        },
        {
          name: 'Connected Path',
          type: 'line',
          data: trailPoints,
          smooth: false,
          symbol: 'circle',
          symbolSize: 7,
          z: 3,
          lineStyle: {
            color: 'rgba(91, 112, 247, 0.6)',
            type: 'dashed',
            width: 1.5
          },
          itemStyle: {
            color: '#7d90ff',
            borderColor: '#1a2459',
            borderWidth: 2
          }
        },
        // Outer ring — same positions, ~40% larger, transparent fill, very low opacity border
        {
          name: 'Bubble Rings',
          type: 'scatter',
          z: 4,
          silent: true,
          data: bubbles.map((b) => ({
            ...b,
            itemStyle: {
              color: 'rgba(0,0,0,0)',
              borderColor: b.itemStyle.borderColor.replace('0.9)', '0.28)'),
              borderWidth: 1.5,
              shadowBlur: 0,
              shadowColor: 'transparent'
            }
          })),
          symbolSize: (val: number[]) => Math.max(36, val[2]) * 1.42,
          label: { show: false },
          emphasis: { scale: false }
        },
        // Inner filled bubble
        {
          name: 'Portfolio Bubbles',
          type: 'scatter',
          z: 5,
          data: bubbles,
          symbolSize: (val: number[]) => Math.max(36, val[2]),
          label: {
            show: true,
            formatter: (params: any) => {
              const [_, __, ___, pnl, ____, ticker] = params.value as [number, number, number, number, number, string];
              return `${ticker}\n${formatPnl(pnl)}`;
            },
            color: '#f3f7ff',
            fontWeight: 700,
            fontSize: 12,
            lineHeight: 16,
            fontFamily: APP_FONT_FAMILY
          },
          emphasis: {
            scale: 1.06
          }
        }
      ] as any
    };
  }, [timeframe, sideFilter]);

  return (
    <div className="bubble-chart-shell">
      <div className="chart-controls">
        <div className="button-group" role="group" aria-label="Chart timeframe">
          {(['1D', '1W', '1M', '3M'] as Timeframe[]).map((frame) => (
            <button
              key={frame}
              type="button"
              className={`control-button ${frame === timeframe ? 'active' : ''}`}
              onClick={() => setTimeframe(frame)}
            >
              {frame}
            </button>
          ))}
        </div>

        <div className="button-group" role="group" aria-label="Options filter">
          {(['ALL', 'CALL', 'PUT'] as const).map((side) => (
            <button
              key={side}
              type="button"
              className={`control-button ${side === sideFilter ? 'active' : ''}`}
              onClick={() => setSideFilter(side)}
            >
              {side}
            </button>
          ))}
        </div>
      </div>

      <div className="bubble-echart">
        <ReactECharts
          echarts={echarts}
          option={option}
          style={{ height: '100%', width: '100%' }}
        />
      </div>
    </div>
  );
};

export default BubbleAreaChart;

// Made with Bob
