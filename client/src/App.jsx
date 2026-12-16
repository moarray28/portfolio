import './App.css';
import Content from './components/Content';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Secret from './Secret';
import ThreeBackground from './components/ThreeBackground';
import ChessBackdrop from './components/ChessBackdrop';

function App() {
  return (
    <>
      <ChessBackdrop />
      <ThreeBackground />
      <Navbar />
      <main className="min-h-screen">
        <Content />
        <Secret/>
      </main>
      <Footer />
    </>
  );
}

export default App;
