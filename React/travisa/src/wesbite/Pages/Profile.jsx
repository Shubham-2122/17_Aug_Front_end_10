import React, { useEffect, useState } from 'react'
import Header from '../Coman/Header'
import PageHeader from '../Coman/PageHeader'
import Footer from '../Coman/Footer'
import {
    MDBBtn,
    MDBContainer,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Profile() {

    const redirect = useNavigate()

    const [edituser, setedituser] = useState({
        id: "",
        name: "",
        email: "",
        password: ""

    })

    useEffect(() => {
        sigleuser()
    }, [])

    const sigleuser = async () => {
        try {
            const res = await axios.get(`http://localhost:3000/users/${localStorage.getItem("Uid")}`)
            console.log(res.data)
            setedituser(res.data)
        } catch (error) {
            console.log(error)
            toast.error("Api Data not Found")
        }
    }

    const getchange = (e) => {
        setedituser({
            ...edituser,
            [e.target.name]: e.target.value
        })
    }

    const Userupdate = async (e) => {
        e.preventDefault()

        try {
            const res = await axios.put(`http://localhost:3000/users/${edituser.id}`, edituser)
            console.log(res.data)
            toast.success("profile update successfully")
            localStorage.setItem("Uname",edituser.name)
            setedituser({
                id: "",
                name: "",
                email: "",
                password: ""
            })
            redirect("/")
        } catch (error) {
            console.log(error)
            toast.error("Api data Not Found")
        }
    }

    return (
        <div>
            <Header />
            <PageHeader title="Profile" name="Profile" />
            <MDBContainer fluid className='d-flex align-items-center justify-content-center bg-image' >
                <div className='mask gradient-custom-3'></div>
                <MDBCard className='m-5' style={{ maxWidth: '900px' }}>
                    <form action="" onSubmit={Userupdate}>
                        <MDBCardBody className='px-5'>
                            <h2 className="text-uppercase text-center mb-5">User Profile</h2>
                            <MDBInput value={edituser.name} onChange={getchange} name='name' wrapperClass='mb-4' label='Your Name' size='lg' id='form1' type='text' />
                            <MDBInput value={edituser.email} onChange={getchange} name='email' wrapperClass='mb-4' label='Your Email' size='lg' id='form2' type='email' />
                            <MDBInput value={edituser.password} onChange={getchange} name='password' wrapperClass='mb-4' label='Password' size='lg' id='form3' type='password' />

                            <MDBBtn className='mb-4 w-100 gradient-custom-4' size='lg'>Update Profile</MDBBtn>
                        </MDBCardBody>
                    </form>
                </MDBCard>
            </MDBContainer>
            <Footer />
        </div>
    )
}

export default Profile