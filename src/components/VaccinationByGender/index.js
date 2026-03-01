// Write your code here
import {Cell, Pie, PieChart, Legend, ResponsiveContainer} from 'recharts'
import './index.css'

const VaccinationByGender = props => {
  const {getDataByGender} = props
  return (
    <div className="color1">
      <h1>Vaccination by gender</h1>
      <div className="bygender">
        <div className="mid">
          <PieChart width={1000} height={300}>
            <Pie
              cx="50%"
              cy="50%"
              data={getDataByGender}
              startAngle={180}
              endAngle={0}
              innerRadius="40%"
              outerRadius="70%"
              dataKey="count"
            >
              <Cell name="Male" fill="#f54394" />
              <Cell name="Female" fill="#2d87bb" />
              <Cell name="Others" fill="#2cc6c6" />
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

export default VaccinationByGender
