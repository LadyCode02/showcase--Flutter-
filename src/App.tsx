import { Features, SectionWrapper } from "./components";
import assets from "./assets";
import styles from "./styles/Global";

const App = () => {
  return (
    <>
      <SectionWrapper
        title="Entrena mejor, vive más fuerte."
        description="Tu progreso comienza hoy con Strength, supera tus límites cada día y vuélvete imparable."
        showBtn
        mockupImg={assets.img2}
        banner="Background"
      />

      <Features />

   
      <SectionWrapper
        title="Prototipo"
        description="Dale un vistazo a cómo se ve la app en acción."
        video={assets.video}
        banner="Background5"
      />

      <div className="px-4 py-2 justify-center items-center bg-primary flex-col text-center Background3">
        <p className={`${styles.pText} ${styles.whiteText}`}>
          Hecho por <span className="bold">LadyCode</span>
        </p>
      </div>
    </>
  );
};

export default App;
