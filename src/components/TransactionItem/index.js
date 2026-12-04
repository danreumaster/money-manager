// Write your code here
import {Component} from 'react'
import './index.css'

class TransactionItem extends Component {
  onClickDelete = () => {
    const {onClickDeleteItem, item} = this.props
    onClickDeleteItem(item.id)
  }

  render() {
    const {item} = this.props

    return (
      <li>
        <div className="history-list-item">
          <p>{item.title}</p>
          <p>Rs {item.amount}</p>
          <p>{item.type[0].toUpperCase() + item.type.slice(1).toLowerCase()}</p>
          <button
            data-testid="delete"
            type="button"
            onClick={this.onClickDelete}
            className="delete-btn"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
              alt="delete"
              className="delete-btn-img"
            />
          </button>
        </div>
      </li>
    )
  }
}
export default TransactionItem
