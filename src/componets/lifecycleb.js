import React, { Component } from "react";

class LifeCycleB extends Component {
      constructor(props) {
            super(props);
            this.state = {
                  name: "blessings",
            };
            console.log("lifeCycleB constructor");
      }
      static getDerivedStateFromProps(props, state) {
            console.log("lifeCycleB getDerivedStateFromProps");
            return null;
      }
      componentDidMount() {
            console.log("Bcompenents did mount");
      }
      render() {
            console.log("lifeCycleB render");
            return (
                  <div>
                        <h1>hello blessings B</h1>
                  </div>
            );
      }
}
export default LifeCycleB;
