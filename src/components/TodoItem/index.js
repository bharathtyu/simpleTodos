import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = {
    isEditing: false,
    editedText: '',
  }

  onDelete = () => {
    const {todoDetails, deleteTodo} = this.props
    deleteTodo(todoDetails.id)
  }

  onToggle = () => {
    const {todoDetails, toggleComplete} = this.props
    toggleComplete(todoDetails.id)
  }

  onEdit = () => {
    const {todoDetails} = this.props
    this.setState({
      isEditing: true,
      editedText: todoDetails.title,
    })
  }

  onChangeText = e => {
    this.setState({editedText: e.target.value})
  }

  onSave = () => {
    const {todoDetails, updateTodoTitle} = this.props
    const {editedText} = this.state

    updateTodoTitle(todoDetails.id, editedText)
    this.setState({isEditing: false})
  }

  render() {
    const {todoDetails} = this.props
    const {title, isCompleted} = todoDetails
    const {isEditing, editedText} = this.state

    return (
      <li className="todo-item">
        <input type="checkbox" checked={isCompleted} onChange={this.onToggle} />

        {isEditing ? (
          <input
            className="edit-input"
            value={editedText}
            onChange={this.onChangeText}
          />
        ) : (
          <p className={`title ${isCompleted ? 'completed' : ''}`}>{title}</p>
        )}

        {isEditing ? (
          <button type="button" className="edit-btn" onClick={this.onSave}>
            Save
          </button>
        ) : (
          <button type="button" className="edit-btn" onClick={this.onEdit}>
            Edit
          </button>
        )}

        <button type="button" className="delete-btn" onClick={this.onDelete}>
          Delete
        </button>
      </li>
    )
  }
}

export default TodoItem
