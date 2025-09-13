function MapComp(){
            const data = [
        {
            title: "Card One",
            para: "This is the first card with some introductory text."
        },
        {
            title: "Card Two",
            para: "This is the second card. It contains different content."
        },
        {
            title: "Card Three",
            para: "Here is the third card with more information."
        },
        {
            title: "Card Four",
            para: "This is the final card, wrapping things up."
        }
        ];


    return(
        <div>
            {data.map((value,i)=>(
                 <div className='card'>
        <div >
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmG2yrD_8daZgjc-a5IuZHXlV7X-cYMdAlhg&s'></img>
            <h1> {value.title }</h1>
            <p>{value.para}</p>
        </div>
        </div>

                
            ))}
        </div>

    );
}

export default MapComp;