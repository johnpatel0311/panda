import { Link } from 'react-router';

const header = props => {
    return (
        <div className="header_wrap">
            <div className="header_container">
                <div className="logo">
                    <Link to='/'>
                        <img id="responsive-img" src="/assets/image/logo.png" alt="logo" />
                    </Link>
                </div>
                <div className="menu">
                    <Link to='/login' className='login_menu'>Log In</Link>
                    <Link to='signup' className='signup_menu'>Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

header.propTypes = {

};

export default header;