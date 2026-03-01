// Write your code here
import {Cell, Pie, PieChart, Legend, ResponsiveContainer} from 'recharts'
import './index.css'

const VaccinationByAge = props => {
  const {getDataByAge} = props
  return (
    <div className="color1">
      <h1>Vaccination by Age</h1>
      <div className="bygender">
        <div className="mid">
          <PieChart width={1000} height={300}>
            <Pie
              cx="50%"
              cy="50%"
              data={getDataByAge}
              startAngle={0}
              endAngle={360}
              innerRadius="0%"
              outerRadius="70%"
              dataKey="count"
            >
              <Cell name="18-44" fill="#2d87bb" />
              <Cell name="44-60" fill="#a3df9f" />
              <Cell name="Above 60" fill="#64c2a6" />
            </Pie>
            <Legend
              iconType="circle"
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
            />
          </PieChart>
        </div>
      </div>
    </div>
  )
}

export default VaccinationByAge
