import "../Navbar/Navbar.css";



function Navbar() {
    return (

    <nav id="my_nav" className="navbar navbar-expand-lg navbar-light fixed-top">
        <div className="container-fluid">
            <div id="Logo_Design">
                {/* <img src="img/sd_logo.png" class="img-fluid" alt=""/> */}
                <a className="navbar-brand" href="#">Website Library</a>
            </div>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse  flex-row-reverse" id="navbarNav">
                <ul className="navbar-nav mb-2 mb-lg-0">
                    <li className="nav-item">
                        <a className="nav-link active" aria-current="page" href="#">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#about">about</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#blog">blog</a>
                    </li>
                    <li className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button"
                            data-bs-toggle="dropdown" aria-expanded="false">
                            Borrow
                        </a>
                        <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li><a className="dropdown-item text-dark text-center" href="">Borrow book</a></li>
                        </ul>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#Projects">Projects</a>
                    </li>
                    {/* <a target="_blank" href="Login.html"><button class="btn">Login</button></a>
                    <a target="_blank" href="sign_in.html"><button class="btn">sign in</button></a> */}
                </ul>
            </div>
        </div>
    </nav>
    );
}




export default Navbar;