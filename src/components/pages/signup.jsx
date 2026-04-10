import React, { useState } from "react";
import axios from "axios";
import MyInput from "../layouts/input";

import icon_user from "../../assets/image/icon_user.svg";
import icon_mail from "../../assets/image/icon_mail.svg";
import icon_phone from "../../assets/image/icon_phone.svg";
import img_dove from "../../assets/image/img_dove.png";
import img_gmail from "../../assets/image/img_gmail.png";
import img_fox from "../../assets/image/img_fox.png";

function Signup() {
    const [formData, setFormData] = useState({ username: "", email: "", password: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData.password);

        if (formData.username !== "" && formData.email !== "" && formData.password !== "") {
            axios
                .post(`http://localhost:3001/auth/signup`, {
                    username: formData.username,
                    email: formData.email,
                    password: formData.password
                })
                .then(data => { console.log(data); })
                .catch(error => { console.log(error); })
        } else {
            console.log("Insert correctly!");
        }
    };

    return (
        <div className="signup" >
            <div className="signup_left">
                <img src="/assets/image/mark.png" alt="leftimg" />
            </div>
            <div className="signup_right">
                <div className="wrap">
                    <p className="title">Create Account</p>
                    <p className="content">Provide necessary information to proceed<br />with registration or sign up with social media</p>
                    <form onSubmit={handleSubmit}>
                        <MyInput src={icon_user} type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} />
                        <MyInput src={icon_mail} type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                        <MyInput src={icon_phone} type="text" name="phoneNumber" placeholder="Phone Number (Optional)" value={formData.email} onChange={handleChange} />
                        <button className="submit" type="submit">Proceed</button>
                        <button className="alert" type="none">I already have an account</button>
                    </form>
                </div>
                <div className="icons">
                    <a href="http://localhost:3000"><img src={img_gmail} alt="user" /></a>
                    <a href="http://localhost:3000"><img id="responsive-icon" src={img_fox} alt="user" /></a>
                    <a href="http://localhost:3000"><img src={img_dove} alt="user" /></a>
                </div>
            </div>
        </div>
    );
}

export default Signup;