import { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import API from "../api/api";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Analytics() {

    const [labels, setLabels] = useState([]);
    const [values, setValues] = useState([]);

    useEffect(() => {

        API.get("/customers/city-report")

            .then((res) => {

                const cities = Object.keys(res.data);
                const counts = Object.values(res.data);

                setLabels(cities);
                setValues(counts);

            })

            .catch((err) => console.log(err));

    }, []);

    const data = {

        labels,

        datasets: [

            {

                label: "Customers",

                data: values,

                backgroundColor: "#ff0000",

                borderRadius: 8,

                borderWidth: 0

            }

        ]

    };

    const options = {

        responsive: true,

        plugins: {

            legend: {

                labels: {

                    color: "white"

                }

            }

        },

        scales: {

            x: {

                ticks: {

                    color: "white"

                },

                grid: {

                    color: "#333"

                }

            },

            y: {

                beginAtZero: true,

                ticks: {

                    color: "white"

                },

                grid: {

                    color: "#333"

                }

            }

        }

    };

    return (

        <Layout>

            <h1>Analytics</h1>

            <p className="welcome">

                Customer Distribution by City

            </p>

            <div className="chartContainer">

                <Bar
                    data={data}
                    options={options}
                />

            </div>

        </Layout>

    );

}

export default Analytics;