function Card(props) {
    return (
        <div className='card'>
        <div >
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmG2yrD_8daZgjc-a5IuZHXlV7X-cYMdAlhg&s'></img>
            <h1>Hello {props.uni}</h1>
            <p>Welcome TO React</p>
        </div>
        </div>
    );
}

export default Card;