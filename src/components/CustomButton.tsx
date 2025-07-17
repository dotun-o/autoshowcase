// "use client";

import { MouseEventHandler } from "react";

interface Props {
  title: string;
  btnType?: "submit" | "reset" | "button" | undefined;
  containerStyles?: string;
  handleClick?: MouseEventHandler<HTMLButtonElement>;
}

const CustomButton = ({ title, btnType, containerStyles, handleClick }: Props) => {
  return (
    <button
      disabled={false}
      type={btnType ?? "button"}
      className={`custom-btn ${containerStyles}`}
      onClick={handleClick}
    >
      <span className="span-1">{ title }</span>
    </button>
  );
}

export default CustomButton;
