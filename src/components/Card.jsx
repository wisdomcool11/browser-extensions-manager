
import react from 'react'

export default function Card (props){

    return (
        <div className='card'>
            <div className='top_card'>
                <img src={props.logo} alt='card logo' />
                <div>
                    <h4>{props.name}</h4>
                    <p>
                        {props.description}
                    </p>
                </div>
            </div>
            <div className="buttom_card">
                <button className="remove_btn">Remove</button>
                <div className='flip_btn-container'>
                    <button className='flip_btn'> </button>
                </div>
            </div>
        </div>
    )
}
