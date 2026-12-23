import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { NewUser } from '../Slice/userSlice'
import { useNavigate } from 'react-router-dom'

function AddUser() {

    const redirect = useNavigate()

    const [form, setform] = useState({
        id: "",
        name: "",
        email: "",
        password: ""
    })

    const getchnage = (e) => {
        setform({
            ...form,
            id: new Date().getTime().toString(),
            [e.target.name]: e.target.value
        })
    }

    const dispatch = useDispatch()

    const getsumbit = (e) => {
        e.preventDefault()

        dispatch(NewUser(form))
        setform({
            id: "",
            name: "",
            email: "",
            password: ""
        })
        redirect("/")
    }

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 mx-auto">
                        <form onSubmit={getsumbit}>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Enter Name</label>
                                <input type="text" name='name' value={form.name} onChange={getchnage} className="form-control" id="name" />

                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" name='email' value={form.email} onChange={getchnage} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />

                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" name='password' value={form.password} onChange={getchnage} className="form-control" id="exampleInputPassword1" />
                            </div>

                            <button type="submit" className="btn btn-primary">Add User</button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AddUser