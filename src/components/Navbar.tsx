import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    Toy Store
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >
                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to="/"
                            >
                                Productos
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className="btn btn-light ms-lg-3"
                                to="/create"
                            >
                                Nuevo Producto
                            </Link>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;