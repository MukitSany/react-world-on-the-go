import { useState } from "react";




const Countrylist = ({countrylist, handleVisited, handleFlags}) => {
    // console.log(countrylist.cca3.cca3);
    const [visited, setvisited] = useState("")
    
    const handleClicked = () => {
        // if (visited) {
        //     setvisited(false)
        // } else {
        //     setvisited(true)
        // }

        // setvisited(visited? false:true)
        setvisited(!visited)
        handleVisited(countrylist)
        
    }
    
    return (
        <div className={`country ${visited && 'country-visited'}` }>
            <img src={countrylist.flags.flags.png} alt="countrylist.flags.flags.alt" />
            <h3>Country Name : {countrylist.name.official}</h3>
            <h3>Capital : {countrylist.capital.capital}</h3>
            <h3>continents : {countrylist.continents.continents}</h3>
            <p>Area : {countrylist.area.area} {countrylist.area.area > 300000? "Big Country":"Small Country"}</p>
            {/* <h3>Correncies : {countrylist.currencies.currencies.JMD?.name}</h3> */}
            <button onClick={handleClicked}>
                {visited?"Visited": "Not Visited"}
            </button>

            <button onClick={() =>handleFlags(countrylist.flags.flags.png)}>Add Flags</button>


        </div>
    );
};

export default Countrylist;