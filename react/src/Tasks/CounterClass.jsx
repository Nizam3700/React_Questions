import React, { Component } from 'react';

class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => this.setState({ count: this.state.count + 1 });
  decrement = () => this.setState({ count: this.state.count - 1 });

  render() {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h2 className="text-2xl font-bold mb-4 text-purple-600">Class Component Counter</h2>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h3 className="text-3xl font-semibold mb-4">{this.state.count}</h3>
          <div className="space-x-4">
            <button
              onClick={this.increment}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Increment
            </button>
            <button
              onClick={this.decrement}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default CounterClass;
