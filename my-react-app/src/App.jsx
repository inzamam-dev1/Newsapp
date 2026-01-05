import Newsitem from "./component/Newsitem"
import Navbar from "./component/Navbar";
import NewsBoard from "./component/NewsBoard";
import { useState } from "react";
import Footer from "./component/Footer";

export const App = () => {


  const[category,setcategory] = useState("general");


  return (
    <div> 

      <Navbar setcategory={setcategory}/> 
      <NewsBoard category={category}/>
      <Newsitem />
       <Footer/>
    </div>
  )
}
export default App;