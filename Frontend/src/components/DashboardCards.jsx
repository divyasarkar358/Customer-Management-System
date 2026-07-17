import {
  FaUsers,
  FaMoneyBillWave,
  FaCity,
  FaTasks
} from "react-icons/fa";

function DashboardCards({ totalCustomers, citiesCovered }) {

  const cards = [

    {
      title: "Total Customers",
      value: totalCustomers,
      icon: <FaUsers />
    },

    {
      title: "Cities Covered",
      value: citiesCovered,
      icon: <FaCity />
    },

    {
      title: "Revenue",
      value: "₹0",
      icon: <FaMoneyBillWave />
    },

    {
      title: "Pending Tasks",
      value: "0",
      icon: <FaTasks />
    }

  ];

  return (

    <div className="cards">

      {cards.map((card, index) => (

        <div className="card" key={index}>

          <div className="cardIcon">

            {card.icon}

          </div>

          <div>

            <h4>{card.title}</h4>

            <h2>{card.value}</h2>

          </div>

        </div>

      ))}

    </div>

  );

}

export default DashboardCards;