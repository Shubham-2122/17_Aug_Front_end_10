import React, { useEffect, useState } from 'react'
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBIcon,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Login() {


    const redirect = useNavigate()

    useEffect(() => {
        if (localStorage.getItem("Uid")) {
            redirect("/")
        }
    }, [])

    const [form, setform] = useState({
        email: "",
        password: ""
    })

    const getchange = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const getlogin = async (e) => {
        e.preventDefault()

        const { email, password } = form
        try {

            // emty data use
            if (email === "" || password === "") {
                console.log("pls feild data")
                toast.error("pls Field data")
                return false
            }

            // email check?
            const res = await axios.get(`http://localhost:3000/users?email=${email}`)
            //  console.log(res.data)

            if (res.data.length === 0) {
                console.log("Email Does not Match")
                toast.error("Email Does not Match")
                return false
            }

            const admin = res.data[0]
            console.log(admin)

            //  password check
            if (admin.password !== password) {
                console.log("password does not match")
                toast.error("password does not match")
                return false
            }

            //   check status
            if (admin.status === "block") {
                toast.error("Account Has been blocked")
                return false
            }

            localStorage.setItem("Uid", admin.id)
            localStorage.setItem("Uname", admin.name)
            toast.success("Users Login Sucessfully")
            redirect("/")
            console.log("Users login success")


        } catch (error) {
            console.log(error)
            toast.error("Api data not Found")
        }

    }

    return (
        <div>
            <MDBContainer fluid>

                <MDBRow className='d-flex justify-content-center align-items-center h-100'>
                    <MDBCol col='12'>
                        <form action="">

                            <MDBCard className='bg-white my-5 mx-auto' style={{ borderRadius: '1rem', maxWidth: '500px' }}>
                                <MDBCardBody className='p-5 w-100 d-flex flex-column'>

                                    <h2 className="fw-bold mb-2 text-center">Sign in</h2>
                                    <p className="text-white-50 mb-3">Please enter your login and password!</p>

                                    <MDBInput value={form.email} name='email' onChange={getchange} wrapperClass='mb-4 w-100' label='Email address' id='formControlLg' type='email' size="lg" />
                                    <MDBInput value={form.password} name='password' onChange={getchange} wrapperClass='mb-4 w-100' label='Password' id='formControlLg' type='password' size="lg" />

                                    <div>
                                        <p className="mb-4">Don't have an account? <Link to="/newuser" class="text-dark fw-bold">Sign Up</Link></p>

                                    </div>

                                    <MDBBtn size='lg' onClick={getlogin}>
                                        Login
                                    </MDBBtn>

                                    <hr className="my-4" />

                                </MDBCardBody>
                            </MDBCard>

                        </form>
                    </MDBCol>
                </MDBRow>

            </MDBContainer>
        </div>
    )
}

export default Login