import { ChangeEvent, useCallback, useMemo, useState } from "react";

const useForm = <A>(initial: A) => {
  const [inputs, setInputs] = useState(initial);

  const touchMap = useMemo(
    () =>
      //@ts-ignore
      Object.keys(initial).reduce(
        (acc, el) => ({ ...acc, [el]: false }),
        {} as { [key in keyof A]: boolean }
      ),

    [initial]
  );

  const [touched, setTouched] = useState(touchMap);

  const handleTouch = useCallback((touch: string) => {
    setTouched((prev) => ({
      ...prev,
      [touch]: true,
    }));
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement> | any) => {
    const { value, name, files, id, type } = e.target;

    handleTouch(name);

    const isNumberAsString = e.target.getAttribute("data-number-string");
    const isNumber = e.target.getAttribute("data-number");

    if (isNumber || isNumberAsString) {
      if (isNaN(+value)) return;
    }

    setInputs((prev) => ({
      ...prev,
      [name]: isNumber ? +value : value,
    }));
  };

  const setValue = <
    A extends keyof typeof inputs,
    B extends (typeof inputs)[A]
  >(
    key: A,
    value: B
  ) => {
    setInputs((p) => ({ ...p, [key]: value }));
  };

  return {
    touched,
    inputs,
    setInputs,
    handleInputChange,
    handleTouch,
    setTouched,
    setValue,
  };
};
export default useForm;
