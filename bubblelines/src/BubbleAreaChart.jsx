import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const BubbleAreaChart = () => {
  // Generate base data
  const { date, lineData, bubbleData } = useMemo(() => {
    let base = +new Date(1968, 9, 3);
    let oneDay = 24 * 3600 * 1000;
    let date = [];
    let lineData = [Math.random() * 300];
    let bubbleData = [];
    
    for (let i = 1; i < 20000; i++) {
      const now = new Date((base += oneDay));
      const dateStr = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('/');
      const value = Math.round((Math.random() - 0.5) * 20 + lineData[i - 1]);
      
      date.push(dateStr);
      lineData.push(value);
      
      // Create bubble data points at intervals
      if (i % 1000 === 0) {
        bubbleData.push({
          name: `Event ${i/1000}`,
          value: [dateStr, value, Math.random() * 50 + 10] // [x, y, size]
        });
      }
    }
    
    return { date, lineData, bubbleData };
  }, []);

  const option = useMemo(() => ({
    backgroundColor: new echarts.graphic.RadialGradient(0.3, 0.3, 0.8, [
        {
        offset: 0,
        color: '#f7f8fa'
        },
        {
        offset: 1,
        color: '#cdd0d5'
        }
    ]),
    title: {
      text: 'Bubble Area Chart',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: params => {
        if (params.seriesType === 'line') {
          return `${params.name}<br/>Value: ${params.value}`;
        }
        return `${params.data.name}<br/>X: ${params.data.value[0]}<br/>Y: ${params.data.value[1]}`;
      }
    },
    xAxis: {
      type: 'category',
      data: date,
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      scale: true
    },
    series: [
      // Line series
      {
        name: 'Trend Line',
        type: 'line',
        data: lineData,
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: '#5470C6',
          width: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#5470C6' },
            { offset: 1, color: '#5470C622' }
          ])
        }
      },
      // Bubble series
      {
        name: 'Events',
        type: 'scatter',
        data: bubbleData,
        symbolSize: val => val[2], // Use third value for size
        itemStyle: {
          color: '#EE6666',
          opacity: 0.6
        },
        emphasis: {
          label: {
            show: true,
            formatter: params => params.data.name,
            position: 'top'
          }
        }
      }
    ],
    dataZoom: [{
      type: 'inside',
      start: 0,
      end: 10
    }]
  }), [date, lineData, bubbleData]);

  return (
    <ReactECharts
      echarts={echarts}
      option={option}
      style={{ height: '700px', width: '900px' }}
    />
  );
};

export default BubbleAreaChart;
