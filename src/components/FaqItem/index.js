// Write your code here.
import {Component} from 'react'
import './index.css'

class FaqItem extends Component {
  state = {
    isOpen: false,
  }

  toggleButton = () => {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
    }))
  }

  render() {
    const {faqDetails} = this.props
    const {questionText, answerText} = faqDetails
    const {isOpen} = this.state

    return (
      <li className="list-card">
        <div className="top">
          <h1 className="question-text">{questionText}</h1>
          <button
            type="button"
            className="img-button"
            onClick={this.toggleButton}
          >
            {isOpen ? (
              <img
                src="https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png"
                alt="minus"
              />
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png"
                alt="plus"
              />
            )}
          </button>
        </div>
        {isOpen && (
          <div>
            <hr />
            <div>
              <p className="answer-text ">{answerText}</p>
            </div>
          </div>
        )}
      </li>
    )
  }
}

export default FaqItem
