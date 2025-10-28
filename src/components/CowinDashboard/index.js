// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'
import './index.css'

const apiConstantStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'INPROGRESS',
}

class CowinDashboard extends Component {
  state = {
    apiStatus: apiConstantStatus.initial,
    lastSevenDays: [],
    vaccinationByGender: [],
    vaccinationByAge: [],
  }

  componentDidMount() {
    this.getCovidVaccinationData()
  }

  getCovidVaccinationData = async () => {
    this.setState({apiStatus: apiConstantStatus.inProgress})
    const apiUrl = 'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(apiUrl)
    if (response.ok === true) {
      const data = await response.json()
      const {
        last_7_days_vaccination,
        vaccination_by_age,
        vaccination_by_gender,
      } = data
      const lastUpdatedData = last_7_days_vaccination.map(eachVaccine => ({
        dose1: eachVaccine.dose_1,
        dose2: eachVaccine.dose_2,
        vaccineDate: eachVaccine.vaccine_date,
      }))
      this.setState({
        lastSevenDays: lastUpdatedData,
        vaccinationByGender: vaccination_by_gender,
        vaccinationByAge: vaccination_by_age,
        apiStatus: apiConstantStatus.success,
      })
    } else {
      this.setState({apiStatus: apiConstantStatus.failure})
    }
  }

  renderLoaderView = () => (
    <div data-testid="loader" className="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-message">Something went wrong</h1>
    </div>
  )

  renderBarChart = () => {
    const {lastSevenDays, vaccinationByGender, vaccinationByAge} = this.state
    return (
      <>
        <div className="bar-chart-container">
          <VaccinationCoverage vaccinationDetails={lastSevenDays} />
        </div>
        <div className="half-cirlce-container">
          <VaccinationByGender vaccinationByGender={vaccinationByGender} />
        </div>
        <div className="half-cirlce-container">
          <VaccinationByAge vaccinationByAge={vaccinationByAge} />
        </div>
      </>
    )
  }

  renderUsingApiStatus = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstantStatus.success:
        return this.renderBarChart()
      case apiConstantStatus.failure:
        return this.renderFailureView()
      case apiConstantStatus.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="bg-container">
        <div className="logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
            alt="website logo"
            className="logo"
          />
          <h1 className="logo-name">Co-WIN</h1>
        </div>
        <h1 className="title">CoWIN Vaccination in India</h1>
        {this.renderUsingApiStatus()}
      </div>
    )
  }
}

export default CowinDashboard
