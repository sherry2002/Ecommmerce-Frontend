import CryptoJS from 'crypto-js';
import { secret_key } from '../BaseUrl';
import ReactPaginate from "react-paginate";

export const encrptSignature = (url) =>{
     // Generate HMAC signature
     const signature = CryptoJS.HmacSHA256(url, secret_key).toString(); 
     // Encrypt the signature for added security (optional)
     const encryptedSignature = CryptoJS.AES.encrypt(signature, secret_key).toString();

     return encryptedSignature;
}

export const customStyle = (theme) => ({
    control: (provided, state) => ({
      ...provided,
      minHeight: "2.1rem",
      marginTop: "0",
      marginBottom: "0",
      backgroundColor: theme === "dark-theme" ? "#000" : "#fff", // Dynamic background
      color: theme === "dark-theme" ? "#fff" : "#000", // Dynamic text color
    }),
    singleValue: (provided) => ({
      ...provided,
      alignSelf: "center",
      color: theme === "dark-theme" ? "#fff" : "#000", // Dynamic single value color
    }),
    multiValue: (provided) => ({
      ...provided,
      color: theme === "dark-theme" ? "#fff" : "#000",
    }),
    multiValueRemove: (provided, state) => ({
      ...provided,
      color: theme === "dark-theme" ? "#ff4d4d" : "#d9534f", // Cross button color
      cursor: "pointer",
      ":hover": {
        backgroundColor: theme === "dark-theme" ? "#ff4d4d" : "#d9534f", // Change bg on hover
        color: "#fff", // Change color on hover
      },
    }),
    input: (provided) => ({
      ...provided,
      margin: "0",
      color: theme === "dark-theme" ? "#fff" : "#000", // Dynamic input text color
    }),
    valueContainer: (provided) => ({
      ...provided,
      marginTop: "0",
      padding: "0 0.5rem",
    }),
    option: (provided) => ({
        ...provided,
        color: theme === "dark-theme"
              ? "#fff"
              : "#000",
        backgroundColor: theme === "dark-theme"
              ? "#000"
              : "#fff",
        "&:hover": {
              backgroundColor: theme === "dark-theme" ? "#111111" : "#e4e4e4", // Hover effect
        },
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      padding: "0 0.4rem",
      svg: {
        height: "2rem",
        fill: theme === "dark-theme" ? "#fff" : "#000", // Dynamic dropdown icon color
      },
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      margin: "0.4rem 0",
      backgroundColor: theme === "dark-theme" ? "#fff" : "#000", // Dynamic separator color
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 999,
      backgroundColor: theme === "dark-theme" ? "#000" : "#fff", // Dynamic menu background
      color: theme === "dark-theme" ? "#fff" : "#000", // Dynamic menu text color
    }),
    clearIndicator: (provided) => ({
      ...provided,
      padding: "0 0.4rem",
      color: theme === "dark-theme" ? "#fff" : "#000", // Dynamic clear indicator color
    }),
});

//pagination
export const pagination = (data, customFunction) => {
  return (
    <ReactPaginate
      pageCount={data && data.last_page}
      initialPage={0}
      marginPagesDisplayed={5}
      pageRangeDisplayed={2}
      onPageChange={(page) => {
        customFunction(page.selected + 1);
      }}
      breakLabel={". . ."}
      breakClassName={"px-2"}
      containerClassName={"t-list d-flex"}
      pageClassName={"t-list__item mr-0"}
      previousLabel={<i className="las la-angle-double-left"></i>}
      nextLabel={<i className="las la-angle-double-right"></i>}
      pageLinkClassName={
        "t-link t-pt-5 t-pb-5 t-pl-10 t-pr-10 paginav__link paginav__link--light border text-capitalize sm-text"
      }
      previousClassName={
        "t-link t-pt-5 t-pb-5 t-pl-10 t-pr-10 paginav__link paginav__link--light border text-capitalize sm-text"
      }
      nextClassName={
        "t-link t-pt-5 t-pb-5 t-pl-10 t-pr-10 paginav__link paginav__link--light border text-capitalize sm-text"
      }
      activeClassName={"pagination-active"}
      activeLinkClassName={"text-white"}
    />
  );
};

// data count details of tables
export const showingData = (data) => {
  return (
    <>
      {/* todo:: translation function call */}
      Showing {data && data.from} - {data && data.to} of {data && data.total}
    </>
  );
};

   