// Write your code here

import Loader from 'react-loader-spinner'
import {Component} from 'react'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class CowinDashboard extends Component {
  state = {
    getDataByAge: '',
    getDataByGender: '',
    getDataByCoverage: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTheData()
  }

  getTheData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const url = 'https://apis.ccbp.in/covid-vaccination-data'

    const request = await fetch(url)
    if (request.ok) {
      const data = await request.json()
      const newData = data.last_7_days_vaccination.map(each => ({
        vaccinationDate: each.vaccine_date,
        dose1: each.dose_1,
        dose2: each.dose_2,
      }))

      this.setState({
        getDataByCoverage: newData,
        getDataByAge: data.vaccination_by_age,
        getDataByGender: data.vaccination_by_gender,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  render() {
    const {
      getDataByAge,
      getDataByGender,
      getDataByCoverage,
      apiStatus,
    } = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return (
          <div className="container">
            <div className="cowin">
              <img
                src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
                alt="website logo"
                className="plus-img"
              />
              <h1 className="green">Co-WIN</h1>
            </div>
            <h1>CoWIN Vaccination in India</h1>
            <div>
              <VaccinationCoverage getDataByCoverage={getDataByCoverage} />
              <VaccinationByGender getDataByGender={getDataByGender} />
              <VaccinationByAge getDataByAge={getDataByAge} />
            </div>
          </div>
        )
      case apiStatusConstants.inProgress:
        return (
          <div data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
          </div>
        )
      case apiStatusConstants.failure:
        return (
          <div className="container">
            <div className="cowin">
              <img
                src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
                alt="website logo"
                className="plus-img"
              />
              <h1 className="green">Co-WIN</h1>
            </div>
            <h1>CoWIN Vaccination in India</h1>
            <img
              src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
              alt="failure view"
              className="img"
            />
            <h1 className="mid">Something went wrong</h1>
          </div>
        )
      default:
        return null
    }
  }
}

export default CowinDashboard
