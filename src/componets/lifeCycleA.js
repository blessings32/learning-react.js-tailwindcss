import React, { Component } from "react";
import LifeCycleB from "./lifecycleb";
//import LifeCycleB from "./lifeCycleB";

class LifeCycleA extends Component {
      constructor(props) {
            super(props);
            this.state = {
                  name: "blessings",
            };
            console.log("lifeCycleA constructor");
      }
      static getDerivedStateFromProps(props, state) {
            console.log("lifeCycleA getDerivedStateFromProps");
            return null;
      }
      componentDidMount() {
            console.log("compenents did mount");
      }
      render() {
            console.log("lifeCycleA render");
            return (
                  <div>
                        <h1>hello blessings</h1>
                        <LifeCycleB />
                  </div>
            );
      }
}
export default LifeCycleA;
