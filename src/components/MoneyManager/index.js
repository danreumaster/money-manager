import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'
import './index.css'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

const transactionTypeOptions = [
  {optionId: 'INCOME', displayText: 'Income'},
  {optionId: 'EXPENSES', displayText: 'Expenses'},
]

class MoneyManager extends Component {
  state = {
    transactionsList: [],
    title: '',
    amount: '',
    type: 'INCOME',
    balance: 0,
    income: 0,
    expenses: 0,
  }

  onChangeTitle = event => {
    const {value} = event.target
    this.setState({title: value})
  }

  onChangeAmount = event => {
    const {value} = event.target
    this.setState({amount: value})
  }

  onChangeType = event => {
    const {value} = event.target
    this.setState({type: value})
  }

  onClickAdd = () => {
    const {transactionsList, title, amount, type} = this.state
    const {balance, income, expenses} = this.state
    if (title !== '' && amount !== '' && type !== '') {
      const newTransactionsList = [
        {
          id: uuidv4(),
          title,
          amount,
          type,
        },
      ]
      let newIncome = income
      let newBalance = balance
      let newExpenses = expenses
      if (type === 'INCOME') {
        newIncome += parseInt(amount)
        newBalance += parseInt(amount)
      } else {
        newBalance -= parseInt(amount)
        newExpenses += parseInt(amount)
      }
      this.setState({
        transactionsList: [...transactionsList, ...newTransactionsList],
        title: '',
        amount: '',
        type,
        income: newIncome,
        balance: newBalance,
        expenses: newExpenses,
      })
    }
  }

  onClickDeleteItem = id => {
    const {transactionsList} = this.state
    const newTransactionsList = transactionsList.filter(item => item.id !== id)
    let balance = 0
    let income = 0
    let expenses = 0
    for (let i = 0; i < newTransactionsList.length; ) {
      if (newTransactionsList[i].type === 'EXPENSES') {
        balance -= parseInt(newTransactionsList[i].amount)
        expenses += parseInt(newTransactionsList[i].amount)
      } else {
        balance += parseInt(newTransactionsList[i].amount)
        income += parseInt(newTransactionsList[i].amount)
      }
      i += 1
    }
    this.setState({
      transactionsList: newTransactionsList,
      balance,
      income,
      expenses,
    })
  }

  render() {
    const {transactionsList, title, amount} = this.state
    const {income, balance, expenses, type} = this.state

    return (
      <div className="main-container">
        <div className="sub-main-container">
          <div className="name-card">
            <h1 className="name">Richard</h1>
            <p className="greeting">
              Welcome back to your <span>Money Manager</span>
            </p>
          </div>
          <MoneyDetails balance={balance} income={income} expenses={expenses} />
          <div className="bottom-container">
            <form>
              <div>
                <h1 className="form-heading">Add Transaction</h1>
                <div>
                  <label htmlFor="title-input">TITLE</label>
                  <br />
                  <input
                    id="title-input"
                    value={title}
                    placeholder="TITLE"
                    onChange={this.onChangeTitle}
                    type="text"
                  />
                </div>
                <div>
                  <label htmlFor="amount-input">AMOUNT</label>
                  <br />
                  <input
                    id="amount-input"
                    value={amount}
                    placeholder="AMOUNT"
                    onChange={this.onChangeAmount}
                    type="text"
                  />
                </div>
                <div>
                  <label htmlFor="drop-down-type">Type</label>
                  <br />
                  <select
                    id="drop-down-type"
                    onChange={this.onChangeType}
                    value={type}
                  >
                    <option
                      id={transactionTypeOptions[0].optionId}
                      value="INCOME"
                    >
                      {transactionTypeOptions[0].displayText}
                    </option>
                    <option
                      id={transactionTypeOptions[1].optionId}
                      value="EXPENSES"
                    >
                      {transactionTypeOptions[1].displayText}
                    </option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={this.onClickAdd}
                  className="add-btn"
                >
                  Add
                </button>
              </div>
            </form>
            <div className="history-container">
              <h1 className="history-heading">History</h1>
              <ul>
                <li>
                  <div className="history-item-heading">
                    <p>Title</p>
                    <p>Amount</p>
                    <p>Type</p>
                  </div>
                </li>
                {transactionsList.map(item => (
                  <TransactionItem
                    key={item.id}
                    item={item}
                    onClickDeleteItem={this.onClickDeleteItem}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default MoneyManager
