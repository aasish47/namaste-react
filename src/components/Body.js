import RestrauntCard from "./RestrauntCard";
import restaurants from "./RestrauntData";
import { useEffect, useState } from "react";


const dataAdded = {
  id: 16,
  resName: "Added Restaurant",
  cuisine: "Mughlai, Biryani, Hyderabadi",
  resPicture: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg", 
  rating: "4.1 Stars",
};

const Body = () => {

  //Local State Variable(Scope inside the component) by using useState()
  
  const [listOfRestraunts,setListOfRestraunts] = useState(restaurants);
  console.log(listOfRestraunts);


    console.time('filter array');

    useEffect(()=>{
      fetchData();
    },[]);

    console.timeEnd('filter array');

    const fetchData = async () =>{
      const API_DATA = await fetch("https://aot-api.vercel.app/quote");
      
      const json = await API_DATA.json();
      console.log(json);
    };

    
    // Normal JS variable
    // let listOfRestraunts = restaurants;

  return (
    <div className="body">
        <div className="filter">
            <button className="filter-btn" onClick={() =>{
                
                const newList = listOfRestraunts.filter((res) => res.rating > "4.5" );

                // whenever a state variable updates/changes react re-renders that particular component.
                setListOfRestraunts(newList);
                
            }}>Top Rated Restraunts</button>

            <button className="filter-btn" onClick={() =>{
                
                setListOfRestraunts(restaurants);
                
            }}>Show All Restaurants</button>
        </div>

        <div className="add">
            <button className="addRes" onClick={() => {
                listOfRestraunts.push(dataAdded);
                setListOfRestraunts(listOfRestraunts);
                console.log(listOfRestraunts);
            }}>Add Restaurant</button>
        </div>
      {/* <div className="search">Search</div> */}
      <div className="res-container">
        {
          listOfRestraunts.map(restraunt => (
            <RestrauntCard key={restraunt.id} resData ={restraunt}/>
          ))
        }
      </div>
    </div>
  );
};

export default Body;