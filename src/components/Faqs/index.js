// Write your code here.
import {Component} from 'react'
import './index.css'
import FaqItem from '../FaqItem'

class Faqs extends Component {
  render() {
    const {faqsList} = this.props
    return (
      <div className="bg-container">
        <div className="faqs-card">
          <h1 className="main-heading">Faqs</h1>
          <ul className="faqs-list">
            {faqsList.map(eachFaq => (
              <FaqItem faqDetails={eachFaq} key={eachFaq.id} isOpen={false} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Faqs
