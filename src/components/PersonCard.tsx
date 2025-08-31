import type { Person } from "../constants";

interface PersonCardProps {
  person: Person;
}

const PersonCard: React.FC<PersonCardProps> = (props) => {
  const { name, netWorth, company, image } = props.person;
  return (
    <div className="person-card">
      <img src={image} alt={name} className="person-image"/>
      <h2 className="person-name">{name}</h2>
      <p className="person-company">{company}</p>
      <p className="person-netWorth">{netWorth}</p>
    </div>
  );
};

export default PersonCard;
