import React, { useEffect } from 'react'
import Aheader from '../Acoman/Aheader'
import ApageHeader from '../Acoman/ApageHeader'
import useApi from '../../customData/useApi'

function CountryManage() {

    const {data,fetchdata} = useApi("http://localhost:3000/country")

    console.log(data)

    useEffect(()=>{
        fetchdata()
    },[])

  return (
    <div>
        <Aheader />
        <ApageHeader title="Courty Mange" />
    </div>
  )
}

export default CountryManage