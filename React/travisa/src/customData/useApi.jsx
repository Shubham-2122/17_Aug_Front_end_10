import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

function useApi(api) {
    
    const [data,setdata]=useState([])

    const fetchdata = async()=>{
        try {
            const res = await axios.get(api)
            setdata(res.data)
        } catch (error) {
            console.log(error)
            toast.error("Api data not found")
        }
    }
  
    return {data,fetchdata}
}

export default useApi