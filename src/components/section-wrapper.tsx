import styles from "../styles/Global";
// import assets from "../assets";
// import Button from "./button";

interface SectionWrapperProps {
  title: string;
  description: string;
  showBtn?: boolean;
  mockupImg?: string;
  banner?: string;
  reverse?: boolean;
  video?: string;
}

function SectionWrapper({
  title,
  description,
  showBtn,
  mockupImg,
  video,
  banner,
  reverse,
}: SectionWrapperProps) {
  const handleRedirection = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

  return (
    <div
      style={{ padding: 20 }}
      className={`min-h-screen ${styles.section} ${reverse ? styles.bgWhite : styles.bgPrimary} ${banner} overflow-hidden`}
    >
      {/* <div
        className={`flex items-center ${
          reverse ? styles.boxReverseClass : styles.boxClass
        }  w-11/12 sm:w-full minimd:w-3/4`}
      > */}
      <div
        className={`flex flex-col ${video ? "md:flex-col lg:flex-col" : "md:flex-row lg:flex-row"}  items-center justify-between ${reverse ? "md:flex-row-reverse" : ""} w-11/12 md:w-3/4 mx-auto`}
      >
        {/* <div
          className={`${styles.descDiv} ${
            reverse ? " fadeRightMini" : " fadeLeftMini"
          } ${reverse ? styles.textRight : styles.textLeft}`}
        > */}
        <div
          className={`flex-1 text-center md:text-left px-4 md:px-2
  ${reverse ? "md:text-right" : ""}`}
        >
          <h1
            style={{ fontWeight: "800", fontSize: 30 }}
            className={`${reverse ? styles.blackText : styles.whiteText}  ${
              styles.h1Text
            } ${video ? "text-center mx-auto" : ""}`}
          >
            {title}
          </h1>
          <p
            style={{ marginBottom: 20 }}
            className={`mb-8 ${reverse ? styles.blackText : styles.whiteText} ${
              styles.descriptionText
            }`}
          >
            {description}
          </p>

          {showBtn && (
            <div className="flex justify-center md:justify-start lg:justify-start">
              <button
              className="hover:cursor-pointer"
                onClick={() => handleRedirection("https://github.com/LadyCode02/fitnees")}
                //className="hover:bg-[#0e5f9f]"
                style={{
                  backgroundColor: "#6196bf",
                  color: "white",
                  padding: 15,
                  borderRadius: 10,
                  marginTop: 20,
                  marginBottom: 30,
                  fontWeight: 500,
                }}
              >
                GitHub
              </button>
            </div>
          )}
        </div>
        <div
          className={`flex-1 ${styles.flexCenter} ${
            reverse ? "md:order-first" : ""
          } p-0 mb-15 sm:px-0`}
        >
          {/* <img
            src={mockupImg}
            alt="mockup"
            className={`${reverse ? " fadeLeftMini" : " fadeRightMini"} ${
              styles.sectionImg
            }`}
          /> */}

          {video ? (
            <video
              src={video}
              controls
              //playsInline
              className="w-full rounded-xl h-60% fade"
            />
          ) : (
            <img
              src={mockupImg}
              alt="mockup"
              //className="w-full object-contain"
              className={`w-full object-contain ${reverse ? " fadeLeftMini" : " fadeRightMini"} ${
                styles.sectionImg
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default SectionWrapper;
