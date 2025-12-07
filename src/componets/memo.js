import React, { Component } from "react";
import Form from "./forms";
class Memo extends Component {
      constructor(props) {
            super(props);
            this.state = {
                  buttonRef: this.createRef(),
            };
      }
      clickhander = () => {
            this.buttonRef.target().style.backgroundColor = "black";
      };
      render() {
            return (
                  <div className="flex space-x-12 m-3 p-3  w-full">
                        <Form ref={this.clickhander} />
                  </div>
            );
      }
}
export default Memo;
