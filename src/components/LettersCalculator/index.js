// Write your code here.
import {Component} from 'react'

import './index.css'

class LettersCalculator extends Component {
  state = {inputPharse: ''}

  onChangePharseCount = event => {
    const {value} = event.target

    this.setState({inputPharse: value})
  }

  render() {
    const {inputPharse} = this.state
    return (
      <div className="app-container">
        <div className="calculate-and-img-container">
          <div className="calculate-container">
            <h1 className="heading"> Calculate the Letters you enter </h1>
            <div className="input-box-conatiner">
              <label htmlFor="input-box" className="label-element">
                Enter the phrase
              </label>
              <input
                type="text"
                placeholder="Enter the Pharse"
                id="input-box"
                onChange={this.onChangePharseCount}
                className="letters-input-box"
                value={inputPharse}
              />
            </div>
            <p className="button">No.of letters: {inputPharse.length}</p>
          </div>
          <div className="img-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
              alt="letters calculator"
              className="calculate-image"
            />
          </div>
        </div>
      </div>
    )
  }
}

export default LettersCalculator
