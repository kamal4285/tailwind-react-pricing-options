import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  {
    "id": 1,
    "name": "Rahim",
    "physics": 78,
    "chemistry": 72,
    "math": 80
  },
  {
    "id": 2,
    "name": "Karim",
    "physics": 85,
    "chemistry": 80,
    "math": 88
  },
  {
    "id": 3,
    "name": "Sakib",
    "physics": 90,
    "chemistry": 88,
    "math": 92
  },
  {
    "id": 4,
    "name": "Tamim",
    "physics": 65,
    "chemistry": 70,
    "math": 68
  },
  {
    "id": 5,
    "name": "Nafis",
    "physics": 82,
    "chemistry": 76,
    "math": 85
  }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={500} height={500} data={resultData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey={'math'} stroke='red'></Line>
                <Line dataKey={'physics'} stroke='purple'></Line>
                <Line dataKey="chemistry"></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;