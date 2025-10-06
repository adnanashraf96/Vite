import React from "react";

function Header() {
  return (
    <header>
      <h1>Event Name</h1>
      <nav>
        <a href="/home">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/menu">Menu</a>
      </nav>
    </header>
  );
}

function AboutSection() {
  return (
    <section>
      <h2>About Us</h2>
      <p>We are passionate about organizing events that bring people together.</p>
    </section>
  );
}
function MenuSection() {
  return (
    <section>
      <h2>Menu</h2>
      <ul>
        <li>Appetizers</li>
        <li>Main Courses</li>
        <li>Desserts</li>
        <li>Beverages</li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <h2>Contact Us</h2>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <AboutSection />
      <MenuSection />
      <Footer />
    </div>
  );
}

export default App;

