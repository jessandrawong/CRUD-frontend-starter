function Header() {
    return (
        <header className="header">

            <div className="header-content">

                <a className="logo" href="#">
                    Foodies
                </a>

                <nav>
                    <a href="#recipes">Recipes</a>
                    <a href="#recipe-form">Add Recipe</a>
                    <a href="#users">Chefs</a>
                </nav>

            </div>

        </header>
    );
}

export default Header;