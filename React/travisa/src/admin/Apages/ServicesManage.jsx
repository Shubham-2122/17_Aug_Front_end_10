import React, { useEffect, useState } from 'react'
import Aheader from '../Acoman/Aheader'
import ApageHeader from '../Acoman/ApageHeader'
import axios from 'axios'
import { toast } from 'react-toastify'

function ServicesManage() {

    const [service, setservice] = useState([])

    useEffect(() => {
        fetchdata()
    }, [])

    const fetchdata = async () => {
        try {
            const res = await axios.get("http://localhost:3000/services")
            // console.log(res.data)
            setservice(res.data)
        } catch (error) {
            console.log("Api Data not Found", error)
        }
    }

    const [single, setsingle] = useState({
        id: "",
        name: "",
        img: "",
        desc: ""
    })

    const getsingleservice = async (id) => {
        try {
            const res = await axios.get(`http://localhost:3000/services/${id}`)
            console.log(res.data)
            setsingle(res.data)
        } catch (error) {
            console.log(error)
            toast.error("Api Data Not Found")
        }
    }

    const deleteservice=async(id)=>{
        try {
            const res = await axios.delete(`http://localhost:3000/services/${id}`)
            console.log(res.data)
            toast.success("Service deleted")
            fetchdata()
        } catch (error) {
            console.log(error)
            toast.error("Api Data Not Found")
        }
    }

    return (
        <div>
            <Aheader />
            <ApageHeader title="Service Managements" />

            <div className="container">
                <table className="table my-5">
                    <thead>
                        <tr className='text-center'>
                            <th scope="col">#Id</th>
                            <th scope="col">Image</th>
                            <th scope="col">Name</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            service && service.map((data) => {
                                // console.log(data)
                                return (
                                    <tr className='text-center' key={data.id} >
                                        <th scope="row">{data.id}</th>
                                        <td>
                                            <img src={data.img} style={{ width: "100px", height: "100px", borderRadius: "30px" }} alt="" />
                                        </td>
                                        <td>{data.name}</td>
                                        <td>
                                            <button data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => getsingleservice(data.id)} className='btn btn-info'>View</button>
                                            <button className='btn btn-success mx-2'>Edit</button>
                                            <button onClick={()=>deleteservice(data.id)} className='btn btn-danger'>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }

                    </tbody>
                </table>
                <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-5" id="exampleModalLabel">{single.name}</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                            </div>
                            <div className="modal-body">
                                 <div key={single.id} className="col ">
                                            <div className="service-item">
                                                <div className="service-inner">
                                                    <div className="service-img">
                                                        <img src={single.img} style={{ height: "350px" }} className="img-fluid w-100 rounded" alt="Image" />
                                                    </div>
                                                    <div className="service-title">
                                                        <div className="service-title-name">
                                                            <div className="bg-primary text-center rounded p-3 mx-5 mb-4">
                                                                <a href="#" className="h4 text-white mb-0">{single.name}</a>
                                                            </div>
                                                           
                                                        </div>
                                                        <div className="service-content pb-4">
                                                            <a href="#"><h4 className="text-white mb-4 py-3">{single.name}</h4></a>
                                                            <div className="px-4">
                                                                <p className="mb-4">{single.desc}</p>

                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                            </div>
                            
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default ServicesManage