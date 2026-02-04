import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Student from './components/Student.jsx';
import Bg from './image/2206_w019_n002_621b_p15_621.jpg';
function App() {

  return (
    
    <div style = {{backgroundImage: `url(${Bg})`, height:'100vh' ,}}>
      <div>
        <Header />
      </div>
      <div style = {{alignContent:'center' , marginLeft:500 , marginTop:50}}>
         <Student stdInfo={{stdid:6802041510023, name:"Tanapol Auyporn", sect:"TCT"}} />
      <Footer />
      </div>
     
    </div>
  );
}

export default App;
