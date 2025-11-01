import './index.css'
import {Component} from 'react'

class Welcome extends Component {
  state = {isSubscribed: false}

  onButton = () => {
    this.setState(prevState => ({isSubscribed: !prevState.isSubscribed}))
  }

  render() {
    const {isSubscribed} = this.state
    return (
      <div className="bg-container">
        <h1 className="heading">Welcome</h1>
        <p className="description">Thankyou! Happy Learning</p>
        {isSubscribed ? (
          <button type="button" className="button" onClick={this.onButton}>
            Subscribed
          </button>
        ) : (
          <button type="button" className="button" onClick={this.onButton}>
            Subscribe
          </button>
        )}
      </div>
    )
  }
}

export default Welcome
