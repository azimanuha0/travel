import React from "react";
import Header from "./components/Header";
import About_section from "./components/About_section";
import Blog_section from "./components/Blog_section";
import Footer from "./components/Footer";

function App() {
    return (
        <div className="App">
            <Header />
            <About_section />
            <Blog_section />
            <Footer />
        </div>
    );
}
export default App;