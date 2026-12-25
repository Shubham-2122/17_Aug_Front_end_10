import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, getUserAll } from '../Slice/userSlice'

function Home() {

    const { loading, users } = useSelector((state) => state.users)

    // console.log("loading :", loading)
    // console.log("users : ", users)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getUserAll())
    }, [])

    return (
        <div>
            <div className="container">
                <table className="table mt-3 table-dark">
                    <thead>
                        <tr className='text-center'>
                            <th scope="col">#id</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users && users.map((data, index) => {
                                return (
                                    <tr key={data.id} className='text-center'>
                                        <th scope="row">{data.id}</th>
                                        <td>{data.name}</td>
                                        <td>{data.email}</td>
                                        <td>
                                            <button className='btn btn-info'>View</button>
                                            <button className='btn btn-success mx-2'>Edit</button>
                                            <button className='btn btn-danger' onClick={()=>dispatch(deleteUser(data.id))}>Delete</button>

                                        </td>
                                    </tr>
                                )
                            })
                        }

                    </tbody>
                </table>

            </div>
        </div>
    )
}

export default Home