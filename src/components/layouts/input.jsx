// import React, { useState } from "react";

const MyInput = ({ src, type, name, placeholder, value, onChange}) => {
    return (
        <div className="input-container">
            <img src={src} alt="user" className="icon" />
            <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} />
        </div>
    );
};

export default MyInput;