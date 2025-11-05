import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from './Navbar'
import Trindindlider from './Trindinslider'

const Categriy=() =>{
   const {name} = useParams()
  // console.log(useParams())

 const [data, setData] = useState([]);

  useEffect(() => {
    const factData = async () => {
      const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${name}`);
      const data = await api.json();
        // console.log(data);
       setData(data.meals);
    
    };
    factData();
  }, [name]);

  return (
    <>

    <Navbar/>
<div style={{
  width: '90%',
  margin: 'auto',
  display: 'grid',
  gridTemplateColumns:'repeat(auto-fit, minmax(15rem, 1fr))',
  gridGap:"1rem",
  marginTop: "1rem"
  
}}>



    {
      data.map((d)=>{
        return(
          <Link to={`/${d.idMeal}`} className=''>
          <div style={{textAlign:"center"}}>
            <div className="img">
              <img src={d.strMealThumb} alt="" style={{width:"8rem"}} />
            </div>
            <h3>{d.strMeal}</h3>

          </div>
          </Link>
        )
      })
    }
    </div>

    <Trindindlider/>
    </>
  )
}

export default Categriy
