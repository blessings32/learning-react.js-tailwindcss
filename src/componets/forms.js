import React, { Component } from "react";

function stamp(dateInput) {
      const d = new Date(dateInput);
      const h = d.getHours();
      const hh = String(h % 12 || 12).padStart(2, "0");
      const m = String(d.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "pm" : "am";
      const day = d.getDate();
      const months = [
            "jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "July",
            "Aug",
            "Sept",
            "Oct",
            "Nov",
            "Dec",
      ];
      const month = months[d.getMonth() - 1];
      const year = d.getFullYear();
      return `${hh}:${m} ${ampm} ${day} ${month}, ${year}`;
}
class Form extends Component {
      constructor(props) {
            super(props);
            this.state = {
                  title: " ",
                  description: " ",
                  items: [
                        {
                              id: 1,
                              title: "title",
                              time: stamp(Date.now()),
                              body: `Imagine the frustration of finding the perfect car, only to discover that the`,
                        },
                  ],
            };
      }
      fromHandlerTitle = (event) => {
            this.setState({
                  title: event.target.value,
            });
      };
      fromHandlerBody = (event) => {
            console.log(event.target.value);
            this.setState({
                  description: event.target.value,
            });
      };
      onSumbtionHandler = (e) => {
            e.preventDefault();

            let newItem = {
                  id: this.state.id + 1,
                  title: this.state.title,
                  time: stamp(Date.now()),
                  body: this.state.description,
            };
            console.log(this.state);
            this.setState({
                  items: [...this.state.items, newItem],
            });
      };

      render() {
            let memoList = this.state.items.map((memo) => {
                  return (
                        <div key={memo.id} className="w-3/5 p-3 space-y-1">
                              <h1 className="text-xl bg-orange-400 h-11 rounded-t-2xl p-3 w-96">
                                    {memo.title}{" "}
                                    <span className="text-sm">{memo.time}</span>
                              </h1>
                              <p className="bg-sky-100 w-96 p-3">{memo.body}</p>
                        </div>
                  );
            });
            return (
                  <>
                        <form
                              onSubmit={this.onSumbtionHandler}
                              className="bg-gray-100 w-2/5 p-3"
                        >
                              <div>
                                    <label className=" pr-20 text-xl capitalize">
                                          title
                                    </label>
                                    <input
                                          name="title"
                                          value={this.state.title}
                                          onChange={this.fromHandlerTitle}
                                          className="m-2 w-56 border-sky-700 border-solid border-2"
                                          type="text"
                                    />
                              </div>
                              <div>
                                    <label className="text-xl pr-6">
                                          Description
                                    </label>
                                    <textarea
                                          value={this.state.description}
                                          onChange={this.fromHandlerBody}
                                          className="h-32 w-56 border-sky-700 border-solid border-2"
                                    ></textarea>
                              </div>
                              <button
                                    type="buttom"
                                    className="w-32 p-2 mt-5 bg-orange-600 rounded-lg"
                              >
                                    Create
                              </button>
                        </form>
                        <div className="flex flex-wrap space-x-2">
                              {memoList}
                        </div>
                  </>
            );
      }
}
export default Form;
