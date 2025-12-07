import React from "react";

function Components({ student }) {
      return (
            <div className="mb-5 card bg-slate-100 border-white border-2 w-1/4 h-52">
                  <div className={student.color}></div>
                  <div className="mt-4 ml-2">
                        <span className="text-7 font-semibold">Name</span>:{" "}
                        <em className="capitalize">{student.name}</em>
                        <br />
                        <span className="text-7 font-semibold">
                              Position
                        </span>:{" "}
                        <span className="capitalize">{student.position}</span>
                        <br />
                        <span className="text-7 font-semibold">
                              School
                        </span>:{" "}
                        <span className="capitalize">{student.school}</span>
                  </div>
            </div>
      );
}

export default Components;
