import React, { useRef } from "react";
import TextInput from './TextInput';

const ParentComponents = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <>
      <TextInput
        label="Name"
        value=""
        onChange={(val) => console.log(val)}
        ref={inputRef}
      />
      <button onClick={handleFocus}>Focus Input</button>
    </>
  );
};

export default ParentComponents;