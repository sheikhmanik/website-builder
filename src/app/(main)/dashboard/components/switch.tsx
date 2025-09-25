import { FC } from "react";

type Props = {
  onChange: (value: boolean) => void;
  value: boolean;
};

const Switch: FC<Props> = ({ onChange, value }) => {
  return (
    <div className="mx-1">
      <label className="switch">
        <input
          onChange={(e) => onChange(e.target.checked)}
          type="checkbox"
          checked={value}
        />
        <span className="slider round"></span>
      </label>
    </div>
  );
};

export default Switch;
