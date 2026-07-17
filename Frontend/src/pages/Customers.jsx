import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../layout/Layout";
import API from "../api/api";

import {
  FaEdit,
  FaTrash,
  FaPlus
} from "react-icons/fa";

function Customers() {

  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {

    API.get("/customers")

      .then((response) => {

        setCustomers(response.data);
        setFilteredCustomers(response.data);

      })

      .catch((error) => {

        console.log(error);

      });

  };

  const deleteCustomer = (id) => {

    if (window.confirm("Delete this customer?")) {

      API.delete(`/customers/${id}`)

        .then(() => {

          alert("Customer Deleted Successfully");

          loadCustomers();

        })

        .catch((err) => {

          console.log(err);

          alert("Delete Failed");

        });

    }

  };

  const searchCustomers = (text) => {

    const value = text.toLowerCase();
 console.log("Searching:", text);
    const filtered = customers.filter((customer) =>

      customer.name.toLowerCase().includes(value) ||

      customer.email.toLowerCase().includes(value) ||

      customer.city.toLowerCase().includes(value)

    );

    setFilteredCustomers(filtered);

  };

  return (

    <Layout onSearch={searchCustomers}>

      <div className="pageHeader">

        <h1>Customers</h1>

        <Link
          to="/add-customer"
          className="addBtn"
        >

          <FaPlus />

          Add Customer

        </Link>

      </div>
      <div className="searchBox">

    <input
        type="text"
        placeholder="Search by Name, Email or City..."
        onChange={(e) => searchCustomers(e.target.value)}
    />

</div>

      <table className="customerTable">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>Phone</th>

            <th>City</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {

            filteredCustomers.length > 0 ?

              filteredCustomers.map((customer) => (

                <tr key={customer.id}>

                  <td>{customer.id}</td>

                  <td>{customer.name}</td>

                  <td>{customer.email}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.city}</td>

                  <td>

                    <Link

                      to={`/edit-customer/${customer.id}`}

                      className="editBtn"

                    >

                      <FaEdit />

                    </Link>

                    <button

                      className="deleteBtn"

                      onClick={() => deleteCustomer(customer.id)}

                    >

                      <FaTrash />

                    </button>

                  </td>

                </tr>

              ))

              :

              <tr>

                <td
                  colSpan="6"
                  style={{ textAlign: "center" }}
                >

                  No Customers Found

                </td>

              </tr>

          }

        </tbody>

      </table>

    </Layout>

  );

}

export default Customers;