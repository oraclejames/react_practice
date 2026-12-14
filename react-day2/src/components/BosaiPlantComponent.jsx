// Renders the full 5-plant Bonsai gallery
function BosaiPlantComponent() {
  const plantsList = [
    'Bonsaiplant1',
    'Bonsaiplant2',
    'Bonsaiplant3',
    'Bonsaiplant4',
    'Bonsaiplant5',
  ];

  return (
    <div className="plantComponent">
      {plantsList.map((plant, index) => (
        <div key={plant} className="plantCard">
          <img
            src={`/assets/${plant}.jpg`}
            alt={`Bonsai Plant ${index + 1}`}
            className="plantImage"
          />
          <div className="plantCardBody">
            <h3 className="plantCardTitle">Bonsai Edition #{index + 1}</h3>
            <p className="plantDesc">
              Hand-pruned indoor Bonsai — natural air purifier and calm desk centerpiece.
            </p>
            <p className="plantPrice">Price: ${index * 10 + 20}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BosaiPlantComponent;
