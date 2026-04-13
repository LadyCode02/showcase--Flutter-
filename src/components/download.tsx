import styles from "../styles/Global";
// import assets from "../assets";

const Download = () => {
  return (
    <div className={`${styles.section} ${styles.bgWhite}`}>
      <div style={{marginTop:50}} className={`${styles.subSection} flex-col text-center`}>
        <div>
          <h1 style={{ fontWeight: '700' , fontSize: 30}} className={`${styles.h1Text} ${styles.blackText}`}>
            Código fuente
          </h1>
          <p className={`${styles.pText} ${styles.blackText}`}>
           Accede al código fuente completo del proyecto y explora su estructura, funcionalidades y tecnologías utilizadas.
          </p>
        </div>

        <button style={{backgroundColor:"#219ebc", color:"white", padding:15, borderRadius:10, marginTop:20, fontWeight:500}}>GitHub</button>
        <div style={{margin:15}} className={styles.flexCenter}>
          {/* <img
            src={assets.foto05}
            alt="download_png"
            className={styles.fullImg}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default Download;
