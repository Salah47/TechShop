import  Products  from './product';
import contents from './content';
import './cards.css';


export default function Apprender() {
    
    return(
           <div className='App'>
               {contents.map(contents => (
                
                    <Products 
                        key={contents.id}
                        image={contents.image}
                        name={contents.name}
                        price={contents.price}
                        totalSales={contents.totalSales}
                        timeLeft={contents.timeLeft}
                        rating={contents.rating}
                    />
               
               ))}
           </div>
    )
}