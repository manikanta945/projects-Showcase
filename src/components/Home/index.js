import './index.css'

import {Component} from 'react'
import Loader from 'react-loader-spinner'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const activeViewList = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Home extends Component {
  state = {
    activeId: categoriesList[0].id,
    activeData: [],
    activeView: activeViewList.initial,
  }

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    this.setState({activeView: activeViewList.loading})
    const {activeId} = this.state
    const url = `https://apis.ccbp.in/ps/projects?category=${activeId}`

    const responce = await fetch(url)
    const data = await responce.json()
    if (responce.ok) {
      const newData = data.projects.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
      }))
      this.setState({activeData: newData, activeView: activeViewList.success})
    } else {
      this.setState({activeView: activeViewList.failure})
    }
  }

  droupDown = event => {
    this.setState({activeId: event.target.value}, this.getMountData)
  }

  getListOfData = () => {
    const {activeView, activeData} = this.state
    switch (activeView) {
      case activeViewList.failure:
        return (
          <div className="flex">
            <img
              src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
              alt="failure view"
              className="img-failure"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for.</p>
            <button type="button" className="btn" onClick={this.getMountData}>
              Retry
            </button>
          </div>
        )
      case activeViewList.initial:
        return <h1>initial</h1>
      case activeViewList.loading:
        return (
          <div data-testid="loader" className="loader">
            <Loader type="TailSpin" />
          </div>
        )
      case activeViewList.success:
        return (
          <ul>
            {activeData.map(each => (
              <li key={each.id}>
                <img src={each.imageUrl} alt={each.name} />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>
        )

      default:
        return null
    }
  }

  render() {
    const {activeId} = this.state
    return (
      <div>
        <nav className="header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
          />
        </nav>
        <div className="container">
          <select
            className="droupDown"
            value={activeId}
            onChange={this.droupDown}
          >
            {categoriesList.map(each => (
              <option key={each.id} value={each.id}>
                {each.displayText}
              </option>
            ))}
          </select>
          {this.getListOfData()}
        </div>
      </div>
    )
  }
}

export default Home
