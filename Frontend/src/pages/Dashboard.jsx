import { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import API from "../api/api";
import DashboardCards from "../components/DashboardCards";

function Dashboard() {

  const [customers, setCustomers] = useState([]);

  useEffect(() => {

    API.get("/customers")

      .then((res) => {

        setCustomers(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  const totalCustomers = customers.length;

  const citiesCovered = [
    ...new Set(customers.map(c => c.city))
  ].length;

  return (

    <Layout>

      <h1>Dashboard</h1>

      <p className="welcome">

        Welcome to the Customer Management System

      </p>

      <DashboardCards

        totalCustomers={totalCustomers}

        citiesCovered={citiesCovered}

      />

    </Layout>

  );

}

export default Dashboard;