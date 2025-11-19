const Save = ({ listOfNames }) => {
  return (
    <div className="text-center">
      {listOfNames &&
        listOfNames.map((name, index) => (
          <ul key={index}>
            <li className="border-2 bg-amber-700 ml-30 m-20">{name}</li>
          </ul>
        ))}
    </div>
  );
};

export default Save;
