import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layout/Layout";
import API from "../api/api";

function AddCustomer() {

    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        phone: "",
        city: "",
        address: ""
    });

    const handleChange = (e) => {

        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });

    };

    const saveCustomer = (e) => {

        e.preventDefault();

        API.post("/customers", customer)

            .then(() => {

                alert("Customer Added Successfully!");

                navigate("/customers");

            })

            .catch((err) => {

                console.log(err);

                alert("Failed to Add Customer");

            });

    };

    return (

        <Layout>

            <div className="formContainer">

                <h1>Add Customer</h1>

                <form className="customerForm" onSubmit={saveCustomer}>

                    <div className="row">

                        <div className="formGroup">

                            <label>Name</label>

                            <input
                                type="text"
                                name="name"
                                value={customer.name}
                                onChange={handleChange}
                                placeholder="Enter Customer Name"
                                required
                            />

                        </div>

                        <div className="formGroup">

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={customer.email}
                                onChange={handleChange}
                                placeholder="Enter Email"
                                required
                            />

                        </div>

                    </div>

                    <div className="row">

                        <div className="formGroup">

                            <label>Phone</label>

                            <input
                                type="text"
                                name="phone"
                                value={customer.phone}
                                onChange={handleChange}
                                placeholder="Enter Phone Number"
                                required
                            />

                        </div>

                        <div className="formGroup">

                            <label>City</label>

                            <input
                                type="text"
                                name="city"
                                value={customer.city}
                                onChange={handleChange}
                                placeholder="Enter City"
                                required
                            />

                        </div>

                    </div>

                    <div className="formGroup">

                        <label>Address</label>

                        <textarea
                            rows="5"
                            name="address"
                            value={customer.address}
                            onChange={handleChange}
                            placeholder="Enter Address"
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="saveBtn"
                    >
                        Save Customer
                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default AddCustomer;
