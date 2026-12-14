import styles from './BosaiPlantComponent.module.css';

function BosaiPlantTreeComponent({
  name = 'Bonsai Plant',
  price = 20,
  image = '/assets/Bonsaiplant1.jpg',
  features = [],
  isPopular = false,
  children,
}) {
  return (
    <div className={`${styles.plantCard} ${isPopular ? styles.popular : ''}`}>
      {isPopular && <span className={styles.badge}>Most Popular</span>}

      <img src={image} alt={name} className={styles.plantImage} />
      <h3>{name}</h3>
      <p className={styles.plantPrice}>Price: ${price}</p>

      <ul className={styles.features}>
        {features.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>

      {/* Renders whatever button/CTA the parent passes inside <BosaiPlantComponent>...</BosaiPlantComponent> */}
      <div>{children}</div>
    </div>
  );
}

export default BosaiPlantTreeComponent;