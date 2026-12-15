import '../styles/navbar.css';

function Navbar(){
    return (
        <header className="navbar">
            <a href="#home" className="logo">G.</a>

            <nav className="nav-links">
                <a href="home">Home</a>
                <a href="about">About</a>
                <a href="designs">Designs</a>
                <a href="development">Development</a>
                <a href="blog">Blog</a>
                <a href="contact">Contact</a>
            </nav>

            <a href="#contact" className="nav-contact">
                Let's Talk<span>↗</span>
            </a>
        </header>
    );
}

export default Navbar;