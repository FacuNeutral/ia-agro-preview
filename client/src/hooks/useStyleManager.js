import { useEffect, useState } from "react";

export const useStyleManager = () => {
  const compiler = {};

  compiler.getSizeOfElement = (elementRef) => {
    useEffect(() => {
      if (elementRef.current) {
        const result = { width: 0, height: 0 };
        result.width = elementRef.current.getBoundingClientRect().width;
        result.height = elementRef.current.getBoundingClientRect().height;
        setElementSize(result);
      }
    }, [elementRef.current]);

    const [elementSize, setElementSize] = useState({ width: 0, height: 0 });

    return elementSize;
  };

  compiler.setActiveStyle = (condition = true, primaryClass, secondClass) => {
    if (condition) {
      return `${primaryClass} ${secondClass}`;
    } else {
      return primaryClass;
    }
  };

  return compiler;
};
