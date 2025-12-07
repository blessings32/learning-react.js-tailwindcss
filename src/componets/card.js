import React, { Component } from "react";
import Components from "./content";
const students = [
      {
            name: "blessings chaleka",
            position: "Student engineer",
            school: "ndata school",
            color: "bg-blue-400 header w-full h-1/2 ",
      },
      {
            name: "evasi saidi",
            position: "radiographer",
            school: "school of acadamy",
            color: "bg-orange-400 header w-full h-1/2 ",
      },
      {
            name: "mike mangani",
            position: "security analyst",
            school: "graduate",
            color: "bg-yellow-400 header w-full h-1/2 ",
      },
];
// let studentList = students.map((student) => (
//       <Components student={student}></Components>
// ));
//let counter = 0;
let studentList = <Components student={students[0]}></Components>;

class Card extends Component {
      constructor() {
            super();
            this.state = {
                  counter: 1,
            };
            //this.next.bind(students);
      }
      next() {
            this.setState({
                  counter: this.state.counter + 1,
            });

            if (this.state.counter >= students.length - 1) {
                  this.setState({
                        counter: 0,
                  });
            }

            studentList = (
                  <Components
                        student={students[this.state.counter]}
                  ></Components>
            );
            return studentList.props;
      }
      render() {
            return (
                  <>
                        {" "}
                        {studentList}
                        <button
                              className="w-40 bg-slate-800 text-white"
                              onClick={() => this.next()}
                        >
                              Next
                        </button>
                  </>
            );
      }
}

export default Card;
