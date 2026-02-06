import React from "react";

function History({ history }) {
  return (
    <div className="history">
      <h3>History</h3>

      {history.length === 0 && (
        <p>No history yet</p>
      )}

      {history.map((item, i) => (
        <p key={i}>{item}</p>
      ))}
    </div>
  );
}

export default History;
