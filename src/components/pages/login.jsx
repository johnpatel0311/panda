import React, { useState } from "react";
import MyInput from "../layouts/input";
import icon_user from "../../assets/image/icon_user.svg";
import icon_lock from "../../assets/image/icon_lock.svg";
import img_dove from "../../assets/image/img_dove.png";
import img_gmail from "../../assets/image/img_gmail.png";
import img_fox from "../../assets/image/img_fox.png";

function Login() {
    return (
        <div className="login">
            <div className="container">
                <div className="login_left">
                    <img src="/assets/image/mark.png" alt="leftimg" />
                </div>
            </div>
            <div className="login_right">
                <div className="wrap">
                    <p className="title">Welcome Back</p>
                    <p className="content">Go ahead and log in. Get acces to your<br />incredible account!</p>
                    <form>
                        <MyInput src={icon_user} type="text" name="username" placeholder="Username" />
                        <MyInput src={icon_lock} type="password" name="password" placeholder="Password" />
                        <button className="submit" type="submit">Log In</button>
                        <button className="alert" type="none">I forgot my password</button>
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

export default Login;