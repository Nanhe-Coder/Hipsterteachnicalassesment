import Header from "./Components/Header";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Theme1Page from './pages/Theme1page';
import Theme2Page from './pages/Theme2page';
import Theme3Page from './pages/Theme3page';
import { ThemeProvider } from "./context/Themecontext";

export default function App() {
  return (
    <ThemeProvider>
       <Router>
          <Header />
        <Routes>
          <Route path="/" element={<Theme1Page />} />
          <Route path="/theme2" element={<Theme2Page />} />
          <Route path="/theme3" element={<Theme3Page />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
