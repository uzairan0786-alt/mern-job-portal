
import React from 'react';


const companies = [
  { id: 1, name: "Google", logo: "https://cdn.simpleicons.org/google" },
  { id: 2, name: "Microsoft", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJFxfgtmC43i_LmI_cLo9Mb4rFbtSFGdUGS8lXA9OAeQ&s=10" },
  { id: 3, name: "Amazon", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10" },
  { id: 4, name: "Meta", logo: "https://cdn.simpleicons.org/meta" },
  { id: 5, name: "Apple", logo: "https://cdn.simpleicons.org/apple" },
  { id: 6, name: "Netflix", logo: "https://cdn.simpleicons.org/netflix" },
  { id: 7, name: "Adobe", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYA1WenPdYSsIEjxdyJdKceHc4kkKbJzWIRI1cl0lkuWCByKQMiwWAprQ&s=10" },
  { id: 8, name: "Infosys", logo: "https://cdn.simpleicons.org/infosys" },
  { id: 9, name: "Wipro", logo: "https://cdn.simpleicons.org/wipro" },
  { id: 10, name: "Accenture", logo: "https://cdn.simpleicons.org/accenture" },
  { id: 11, name: "IBM", logo: "https://assets.ibm.com/is/image/ibm/1956_Logo_YK00320" },
  { id: 12, name: "TCS", logo: "https://cdn.simpleicons.org/tcs" },
];

const Companies = () => {
    return (
        <section className="companies-section">
            <h1 className="heading">Top Companies Hiring Now</h1>

            <div className="companies-grid">
                {companies.map((company) => (
                    <div className="company-card" key={company.id}>
                        <img
                            src={company.logo}
                            alt={company.name}
                        />
                        <h3>{company.name}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Companies;
