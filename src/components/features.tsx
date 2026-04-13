import assets from "../assets";
import styles from "../styles/Global";

interface FeatureCardProps {
  iconUrl: string;
  iconText: string;   
}

const FeatureCard = ({ iconUrl, iconText }: FeatureCardProps) => (
  <div className={styles.featureCard}>
    <img src={iconUrl} alt="icon" className={styles.featureImg}  style={{width: 'clamp(40px, 80px, 100px)', height: 'clamp(40px, 80px, 100px)'}} />
    <p className={styles.featureText}>{iconText}</p>
  </div>
);

const Features = () => {
  return (
    <div style={{height:"70vh", maxWidth:"100%", padding:20}} className={`${styles.section} ${styles.bgPrimary} bg-blue-400`}>
      <div className={`${styles.subSection} flex-col text-center`}>
        <div>
          <h1 style={{ fontWeight: '800' , fontSize: 30}} className={`${styles.h1Text} ${styles.whiteText}`}>
            Tecnologías
          </h1>
          <p style={{marginBottom:30}} className={`${styles.pText} ${styles.whiteText}`}>
            Desarrollada con Flutter y Dart para una experiencia móvil fluida y moderna.
          </p>
        </div>

        <div style={{gap:10, paddingBottom:10}} className={styles.flexWrap}>
          <FeatureCard iconUrl={assets.flutter} iconText="Flutter" />
          <FeatureCard iconUrl={assets.dart} iconText="Dart" />
        </div>
      </div>
    </div>
  );
};

export default Features;
