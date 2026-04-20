    import logo from "../assets/images/logo.jpg";
    import basket from "../assets/images/basket-shopping-svgrepo-com.svg";

    const Nav = () => {
    return (
        <>
            <nav className="nav">
                <div className="container">
                    <div className="nav_box">
                    <div className="nav_logo">
                        <img src={logo} alt="" />
                    </div>
                    <div className="nav_basket">
                        <img src={basket} alt="" />

                    </div>
                    </div>
                </div>
            </nav>
        </>
    )
    }

    export default Nav