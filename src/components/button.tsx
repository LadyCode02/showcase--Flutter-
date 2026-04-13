import { useState } from "react";
import styles from "../styles/Global";

interface ButtonProps {
  assetUrl: string;
  link: string;
}

type QRModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const QRModal = ({ isOpen, onClose }: QRModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-80 md:w-100 lg:w-100 text-center">
        <h2
          style={{ fontWeight: 500, paddingTop: 30 }}
          className="text-lg font-bold mb-4"
        >
          Abrir en Expo Go
        </h2>

        <ol
          style={{ padding: "20px 80px" }}
          className="px-20 text-left text-sm mb-4 space-y-2"
        >
          <li>1. Descarga Expo Go</li>
          <li>2. Abre la app</li>
          <li>3. Escanea el código QR</li>
        </ol>

        <button
          style={{
            marginBottom: 30,
            padding: 10,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "black",
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="bg-black text-white px-8 py-2 rounded-lg"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

const Button = ({ assetUrl }: ButtonProps) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      style={{ padding: 5, marginBottom: 15, gap:10 }}
      className={
        "flex flex-row bg-black rounded-xl w-[35%] md:w-[45%] lg:w-[25%] justify-around"
      }
      //className={`${styles.btnBlack} flex items-center gap-3 px-4 py-2 rounded-lg hover:opacity-90 transition`}
      onClick={() => setShowModal(true)}
    >
      <img src={assetUrl} alt="expo_icon" className={""} />
      <div className="flex flex-col justify-start ml-4">
        <p className={`${styles.btnText} font-normal text-xs justify-start`}>Ver desde</p>
        <p className={`${styles.btnText} font-bold text-sm`}></p>
      </div>

      <QRModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Button;
