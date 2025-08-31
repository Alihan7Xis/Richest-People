import React from "react";
import { people } from "../constants";
import PersonCard from "./PersonCard";
import "./PeopleList&Card.css";

const PeopleList: React.FC = () => {
  return (
    <div className="grid">
      {people.map((person) => (
        <PersonCard key={person.id} person={person} />
      ))}
    </div>
  );
};

export default PeopleList;
