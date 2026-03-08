import React from 'react';
import ReactECharts from 'echarts-for-react';

const TestChart = () => {
    const option = {
        title: {
          text: 'Simple Chart',
        },
        xAxis: {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320],
          },
        ],
      };
    
      return <ReactECharts option={option} style={{ height: '500px', width: '100%' }} />;
};

export default TestChart;