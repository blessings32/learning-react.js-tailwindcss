import React, { createRef } from "react";
import { Component } from "react";

class Parent extends Component {
	constructor() {
		super()
		this.state = {
			buttonRef : createRef()
		}
	}
	onclickHandler = () => {
		this.state.buttonRef
			.current.focus();
	}

	render() {
		return (
			<div>
				<button onClick={this.onclickHandler}>Focus the input</button>
				<input ref={this.state.buttonRef} type="text" />
			</div>
		)
	}
}

export default Parent;