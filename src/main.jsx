import { createRoot } from 'react-dom/client';
import Home from './assets/home';
import About from './assets/about';
import Contact from './assets/contact';

const root = createRoot(document.getElementById("root"));
const pathname = window.location.pathname;

if (pathname === "/") {
  root.render(<Home />);
} else if (pathname === "/about") {
  root.render(<About />);
} else if (pathname === "/contact") {
  root.render(<Contact />);
}
