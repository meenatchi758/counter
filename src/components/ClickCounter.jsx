import React, { Component } from "react";

class ClickCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0, // initialize counter
    };
  }

  // Function to increment counter
  incrementCounter = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    const { count } = this.state;

    return (
      <div style={styles.container}>
        <h2>Click Counter</h2>
        <p style={styles.counterText}>Count: {count}</p>
        <button style={styles.button} onClick={this.incrementCounter}>
          Click Me
        </button>
      </div>
    );
  }
}

// Inline styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  counterText: {
    fontSize: "20px",
    margin: "10px 0",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ClickCounter;
