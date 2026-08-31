function Footer() {
    const year = new Date().getFullYear();
    return <footer className="footer">
        Copyright {year} Duncan Petersen-Jones
    </footer>
}

export default Footer