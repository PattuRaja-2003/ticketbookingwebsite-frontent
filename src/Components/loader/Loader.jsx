import React from "react";
import loaderStyle from "./Loader.module.css";
const Loader = () => {

  return (
    <div className={loaderStyle.condainer}>
        <div className={loaderStyle.loader}></div>
    </div>
  )
  
};

export default Loader;
