import "./App.css";
import { Component } from "react";
//import LifeCycleA from "./componets/lifeCycleA";
import Memo from "./componets/memo";
//import Card from "./componets/card";
class App extends Component {
      render() {
            return (
                  <div className="App">
                        {/* <Card /> */}
                        <Memo />
                        {/* <LifeCycleA /> */}
                  </div>
            );
      }
}

export default App;
