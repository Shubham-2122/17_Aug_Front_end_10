import React, { useState } from 'react'
import {
    MDBBtn,
    MDBContainer,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

function Register() {

    const redirect = useNavigate()

    const [newdata, setnewdata] = useState({
        id: "",
        name: "",
        email: "",
        password: "",
        status: ""
    })

    const getchange = (e) => {
        setnewdata({
            ...newdata,
            id: new Date().getTime().toString(),
            status: "unblock",
            [e.target.name]: e.target.value
        })
    }

    const newregister = async (e) => {
        e.preventDefault()

        try {
            if (newdata.email == "" || newdata.name == "" || newdata.password == "") {
                toast.error("pls field data")
                return false
            }

            const res = await axios.post("http://localhost:3000/users", newdata)
            console.log(res.data)
            setnewdata({
                id: "",
                name: "",
                email: "",
                password: "",
                status: ""
            })
            toast.success("new User register")
            redirect("/login")

        } catch (error) {

        }
    }

    return (
        <div>
            <MDBContainer fluid className='d-flex align-items-center justify-content-center bg-image' >
                <div className='mask gradient-custom-3'></div>
                <MDBCard className='m-5' style={{ maxWidth: '600px' }}>
                    <form action="">
                        <MDBCardBody className='px-5'>
                            <h2 className="text-uppercase text-center mb-5">Create an account</h2>
                            <MDBInput value={newdata.name} onChange={getchange} name='name' wrapperClass='mb-4' label='Your Name' size='lg' id='form1' type='text' />
                            <MDBInput value={newdata.email} onChange={getchange} name='email' wrapperClass='mb-4' label='Your Email' size='lg' id='form2' type='email' />
                            <MDBInput value={newdata.password} onChange={getchange} name='password' wrapperClass='mb-4' label='Password' size='lg' id='form3' type='password' />

                            <p>Already Acount <Link to="/login" >Login</Link> </p>
                            <MDBBtn onClick={newregister} className='mb-4 w-100 gradient-custom-4' size='lg'>Register</MDBBtn>
                        </MDBCardBody>
                    </form>
                </MDBCard>
            </MDBContainer>
        </div>
    )
}

export default Register