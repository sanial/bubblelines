import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts'; 
import ReactECharts from 'echarts-for-react';

const data = [
    [
      [28, 77, 200, 'Australia', 'PUT'],
      [31, 77.4, 300, 'Canada', 'PUT'],
      [15, 68, 400, 'China', 'PUT'],
      [13, 74.7, 500, 'Cuba', 'PUT'],
      [28, 75, 100, 'Finland', 'PUT'],
    ],
    [
      [44, 81.8, 200, 'Australia', 'CALL'],
      [43, 81.7, 300, 'Canada', 'CALL'],
      [13, 76.9, 500, 'China', 'CALL'],
      [21, 78.5, 600, 'Cuba', 'CALL'],
      [38, 80.8, 800, 'Finland', 'CALL'],
      [37, 81.9, 900, 'France', 'CALL'],
      [44, 81.1, 200, 'Germany', 'CALL'],
    ]
    
  ];
  
  const OptionsChart = () => {
    const option = {
        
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
          text: 'Life Expectancy and GDP by Country',
          left: '5%',
          top: '3%'
        },
        legend: {
          right: '10%',
          top: '3%',
          data: ['PUT', 'CALL']
        },
        grid: {
          left: '8%',
          top: '10%'
        },
        xAxis: {
            type: 'value',
            name: 'GDP',
            nameLocation: 'middle',
            nameGap: 30,
            axisLine: {
              lineStyle: {
                color: '#595959'
              }
            },
            splitLine: {
              lineStyle: {
                type: 'dashed'
              }
            }
        },
        yAxis: {
            type: 'value',
            name: 'Life Expectancy',
            nameLocation: 'middle',
            nameGap: 40,
            axisLine: {
              lineStyle: {
                color: '#595959'
              }
            },
            splitLine: {
              lineStyle: {
                type: 'dashed'
              }
            }
          },
        series: [
          {
            name: 'PUT',
            data: data[0],
            type: 'scatter',
            symbolSize: function (data) {
              return Math.sqrt(data[2]) / 5e2;
            },
            emphasis: {
              focus: 'series',
              label: {
                show: true,
                formatter: function (param) {
                  return param.data[3];
                },
                position: 'top'
              }
            },
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(120, 36, 50, 0.5)',
              shadowOffsetY: 5,
              color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                {
                  offset: 0,
                  color: 'rgb(251, 118, 123)'
                },
                {
                  offset: 1,
                  color: 'rgb(204, 46, 72)'
                }
              ])
            }
          },
          {
            name: 'CALL',
            data: data[1],
            type: 'scatter',
            symbolSize: function (data) {
              return Math.sqrt(data[2]) / 5e2;
            },
            emphasis: {
              focus: 'series',
              label: {
                show: true,
                formatter: function (param) {
                  return param.data[3];
                },
                position: 'top'
              }
            },
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(25, 100, 150, 0.5)',
              shadowOffsetY: 5,
              color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                {
                  offset: 0,
                  color: 'rgb(129, 227, 238)'
                },
                {
                  offset: 1,
                  color: 'rgb(25, 183, 207)'
                }
              ])
            }
          }
        ]
      };
  
    return (
      <ReactECharts
        option={option}
        style={{ height: '700px', width: '900px' }}
        notMerge={true}
        lazyUpdate={true}
      />
    );
  };
  
  export default OptionsChart;