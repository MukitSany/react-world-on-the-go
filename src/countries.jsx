import React, { use, useState } from 'react';
import Countrylist from './Countrylist';
import './App.css'


const Countries = ({countriespromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([])
    const [vistedFlag, setVistedFlag] = useState([])

    const handleFlags = (flag) => {
        // console.log("flag Clicked",flag);
        const newFlag = [...vistedFlag, flag]
        setVistedFlag(newFlag);
    }

    const handleVisited = (countrylist) => {
        console.log("clicked countries", countrylist);
        const newVisitedCountries = [...visitedCountries, countrylist]
        setVisitedCountries(newVisitedCountries);
    }

    const countriesData = use(countriespromise);
    const country = countriesData.countries
    // console.log(country);
    return (
        <div>
            <h1>Total Countries {country.length}</h1>
            <h3>Country visited : {visitedCountries.length}</h3>
            <h3>Visited Flag : {vistedFlag.length}</h3>

            <ol>
                {
                visitedCountries.map(countrylist => <li key={countrylist.cca3.cca3}>{countrylist.name.common}</li>)
            }
            </ol>
            <div className='visited-flag'>
                {
                vistedFlag.map((flag, index) => <img key={index} src={flag} alt="" />)
            }
            </div>
            <div className='countries'>
                {
                country.map(countrylist => <Countrylist key={countrylist.cca3.cca3} countrylist={countrylist} handleVisited={handleVisited} handleFlags = {handleFlags}></Countrylist>)
            }
            </div>
        </div>
    );
};

export default Countries;