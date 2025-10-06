import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<Props> = ({ children, ...rest }) => {
  return (
    <button
      {...rest}
      style={{
        padding: "6px 12px",
        margin: 0,
        border: "1px solid #ccc",
        borderRadius: 6,
        cursor: "pointer",
        background: "#eee",
      }}
    >
      {children}
    </button>
  );
};

export default Button;
