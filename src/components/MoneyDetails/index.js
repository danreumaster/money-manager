// Write your code here
import {Component} from 'react'
import './index.css'

class MoneyDetails extends Component {
  render() {
    const {balance, income, expenses} = this.props
    return (
      <div className="money-details-container">
        <div className="balence-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
            className="bal-inc-exp-img"
          />
          <div>
            <p className="money-details-heading">Your Balance</p>
            <p className="amount-text" data-testid="balanceAmount">
              Rs {balance}
            </p>
          </div>
        </div>
        <div className="income-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
            className="bal-inc-exp-img"
          />
          <div>
            <p className="money-details-heading">Your Income</p>
            <p className="amount-text" data-testid="incomeAmount">
              Rs {income}
            </p>
          </div>
        </div>
        <div className="expenses-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
            className="bal-inc-exp-img"
          />
          <div>
            <p className="money-details-heading">Your Expenses</p>
            <p className="amount-text" data-testid="expensesAmount">
              Rs {expenses}
            </p>
          </div>
        </div>
      </div>
    )
  }
}
export default MoneyDetails
