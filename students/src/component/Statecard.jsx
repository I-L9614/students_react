import './StateCard.css'

function Statecard({number, text }) {
  return (
    <button className="filter-button">
        <span className='card-num'>{`${number}`}</span> <br />
        <span className='card-text'>{`${text}`}</span>
    </button>
  )
}

export default Statecard