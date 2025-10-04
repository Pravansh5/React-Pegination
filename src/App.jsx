import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [products, setProducts] = useState(null);
  const [ currentPg,setCurrentPg]=useState(1);
  async function fetchData(){
  
      let res=await fetch('https://fakestoreapi.com/products');
      let data=await res.json();
      setProducts(data);
    
  }

  useEffect(()=>{
    fetchData();
  },[]);
  if(!products){
    return null
  }
  const totalProds=products.length;
  const productPerPg=5;
  const startIndx=currentPg*productPerPg-productPerPg;
  const endIndx=currentPg*productPerPg;
  const currentPgProds=products.slice(startIndx,endIndx);

  return (
    <>
     <div style={{display:"grid", gap:"40px", gridTemplateColumns:"repeat(3,1fr)" , justifyContent:"space-between"}} >
      {currentPgProds?.map((ele,i)=>(
        <div key={i} style={{ border:"4px solid white" }}>
          <img src={ele.image} width="100px" alt="" />
          <p style={{
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden"
}}>Title : {ele.title}</p>
          <p>Price : {ele.price}</p>
<p style={{
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden"
}}>
  Desc : {ele.description}
</p>        </div>
      ))}
     </div>
     <div>
      <button disabled={startIndx<=0?true:false} onClick={()=>setCurrentPg(prev=>prev-1)}>Prev</button>
      <button disabled={endIndx>=totalProds?true:false} onClick={()=>setCurrentPg(prev=>prev+1)}>Next</button>
     </div>
    </>
  )
}

export default App
