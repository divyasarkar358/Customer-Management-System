import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout/Layout";
import API from "../api/api";

function EditCustomer() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [customer, setCustomer] = useState({

        name:"",
        email:"",
        phone:"",
        city:"",
        address:""

    });

    useEffect(() => {

        API.get(`/customers/${id}`)

        .then((res)=>{

            setCustomer(res.data);

        });

    },[]);

    const handleChange=(e)=>{

        setCustomer({

            ...customer,

            [e.target.name]:e.target.value

        });

    };

    const updateCustomer=(e)=>{

        e.preventDefault();

        API.put(`/customers/${id}`,customer)

        .then(()=>{

            alert("Customer Updated Successfully");

            navigate("/customers");

        });

    };

    return(

        <Layout>

        <div className="formContainer">

            <h1>Edit Customer</h1>

            <form onSubmit={updateCustomer} className="customerForm">

                <input
                type="text"
                name="name"
                value={customer.name}
                onChange={handleChange}
                placeholder="Name"
                />

                <input
                type="email"
                name="email"
                value={customer.email}
                onChange={handleChange}
                placeholder="Email"
                />

                <input
                type="text"
                name="phone"
                value={customer.phone}
                onChange={handleChange}
                placeholder="Phone"
                />

                <input
                type="text"
                name="city"
                value={customer.city}
                onChange={handleChange}
                placeholder="City"
                />

                <textarea

                name="address"

                value={customer.address}

                onChange={handleChange}

                />

                <button className="saveBtn">

                    Update Customer

                </button>

            </form>

        </div>

        </Layout>

    );

}

export default EditCustomer;