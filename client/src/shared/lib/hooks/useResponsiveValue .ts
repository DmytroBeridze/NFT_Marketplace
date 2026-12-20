// import { useEffect, useState } from 'react';

// type BrackpointsType<T> = {
//   minWidth: number;
//   value: T;
// };

// export const useResponsiveValue = <T>(
//   brackpoints: BrackpointsType<T>[],
//   defaultValue: T,
// ) => {
//   const [responsiveValue, setResponsiveValue] = useState(defaultValue);

//   useEffect(() => {
//     const handleResize = () => {
//       const sortedPoints = [...brackpoints].sort(
//         (a, b) => b.minWidth - a.minWidth,
//       );
//       const currentValue = sortedPoints.find(
//         (data) => window.innerWidth >= data.minWidth,
//       );

//       currentValue
//         ? setResponsiveValue(currentValue.value)
//         : setResponsiveValue(defaultValue);
//     };

//     handleResize();

//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return { responsiveValue };
// };

import { useEffect, useState } from 'react';

type BrackpointsType<T> = {
  minWidth: number;
  value: T;
};

export const useResponsiveValue = <T>(
  brackpoints: BrackpointsType<T>[],
  defaultValue: T,
) => {
  const getResponsiveValue = () => {
    const sortedPoints = [...brackpoints].sort(
      (a, b) => b.minWidth - a.minWidth,
    );

    const currentValue = sortedPoints.find(
      (data) => window.innerWidth >= data.minWidth,
    );

    return currentValue ? currentValue.value : defaultValue;
  };

  const [responsiveValue, setResponsiveValue] = useState<T>(getResponsiveValue);

  useEffect(() => {
    const handleResize = () => {
      setResponsiveValue(getResponsiveValue());
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { responsiveValue };
};
