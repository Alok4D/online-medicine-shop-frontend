"use client";

import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & {
  title?: string;
};

export function CustomerCentricIcon({ title, ...props }: IconProps) {
  return (
    <svg
      width="75"
      height="75"
      viewBox="0 0 75 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M53.125 43.139C53.125 42.0587 53.125 41.5187 53.2875 41.0375C53.76 39.6387 55.0056 39.0962 56.2534 38.5278C57.6563 37.8887 58.3575 37.5694 59.0525 37.5131C59.8416 37.4494 60.6319 37.6194 61.3063 37.9978C62.2003 38.4994 62.8237 39.4528 63.4622 40.2281C66.41 43.8087 67.8841 45.5994 68.4234 47.5737C68.8588 49.1669 68.8588 50.8331 68.4234 52.4262C67.6369 55.3059 65.1516 57.72 63.3119 59.9544C62.3709 61.0972 61.9003 61.6687 61.3063 62.0022C60.6319 62.3806 59.8416 62.5506 59.0525 62.4869C58.3575 62.4306 57.6563 62.1112 56.2534 61.4722C55.0056 60.9037 53.76 60.3612 53.2875 58.9625C53.125 58.4812 53.125 57.9412 53.125 56.8609V43.139Z"
        stroke="#006CF9"
        strokeWidth="5"
      />
      <path
        d="M29.6875 65.625C34.0022 69.7916 40.9978 69.7916 45.3125 65.625"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.875 43.139C21.875 41.779 21.8368 40.5568 20.7372 39.6005C20.3373 39.2527 19.807 39.0112 18.7466 38.528C17.3438 37.8893 16.6424 37.5699 15.9474 37.5137C13.8622 37.3449 12.7404 38.768 11.5379 40.2283C8.58984 43.809 7.11581 45.5993 6.57644 47.5737C6.14119 49.1668 6.14119 50.833 6.57644 52.4262C7.36313 55.3058 9.8485 57.7193 11.6882 59.9537C12.8478 61.3621 13.9555 62.6474 15.9474 62.4862C16.6424 62.4299 17.3438 62.1105 18.7466 61.4715C19.807 60.9887 20.3373 60.7471 20.7372 60.3993C21.8368 59.443 21.875 58.2208 21.875 56.8605V43.139Z"
        stroke="#006CF9"
        strokeWidth="5"
      />
      <path
        d="M6.25 50V37.5C6.25 20.2411 20.2411 6.25 37.5 6.25C54.7587 6.25 68.75 20.2411 68.75 37.5L68.7503 50"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SafeSecureShoppingIcon({ title, ...props }: IconProps) {
  return (
    <svg
      width="75"
      height="75"
      viewBox="0 0 75 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M50 71.875V12.5L12.5 23.4375L9.375 64.0625L50 71.875Z"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54.6875 16.0885L50 12.5V71.875L65.625 67.1875C65.625 58.8659 64.9994 50.5563 63.7537 42.3284L59.7806 16.0885H54.6875Z"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40.6315 15.2344C40.6552 8.93078 38.2483 3.947 34.3837 3.21597C29.5041 2.2929 24.1483 8.49943 22.4213 17.0787C22.1744 18.305 22.0151 19.5135 21.9375 20.6868"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46.4588 13.5404C45.5422 9.84577 43.6032 7.23458 40.9672 6.72024C36.6441 5.87658 31.9369 10.9648 29.8594 18.3819"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39.9665 29.4521C36.8415 28.1369 28.7202 25.7706 26.5732 32.0822C25.4153 35.4863 27.4926 39.1207 31.9275 42.6044C38.1368 47.4819 37.0834 51.6385 35.9468 53.1263C31.929 58.3875 23.8934 55.3185 21.2148 53.1263"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Note: You pasted the same SVG twice (2nd and 3rd).
// Keeping a separate component so we can swap in the correct SVG later without changing usage.
export function AuthorizedRetailerIcon({ title, ...props }: IconProps) {
  return <SafeSecureShoppingIcon title={title} {...props} />;
}

export function AutoshipProgramIcon({ title, ...props }: IconProps) {
  return (
    <svg
      width="75"
      height="75"
      viewBox="0 0 75 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M25 50L52.2503 47.7291C60.7769 47.0188 62.6909 45.1563 63.6359 36.6528L65.625 18.75"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M18.75 18.75H20.3125M68.75 18.75H60.9375"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M29.6875 18.75H51.5625M40.625 29.6875V7.8125"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M18.75 68.75C22.2018 68.75 25 65.9518 25 62.5C25 59.0482 22.2018 56.25 18.75 56.25C15.2982 56.25 12.5 59.0482 12.5 62.5C12.5 65.9518 15.2982 68.75 18.75 68.75Z"
        stroke="#006CF9"
        strokeWidth="5"
      />
      <path
        d="M53.125 68.75C56.5768 68.75 59.375 65.9518 59.375 62.5C59.375 59.0482 56.5768 56.25 53.125 56.25C49.6732 56.25 46.875 59.0482 46.875 62.5C46.875 65.9518 49.6732 68.75 53.125 68.75Z"
        stroke="#006CF9"
        strokeWidth="5"
      />
      <path
        d="M25 62.5H46.875"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M6.25 6.25H9.26875C12.2209 6.25 14.7942 8.20184 15.5102 10.9842L24.8079 47.1141C25.2777 48.94 24.8756 50.8741 23.7133 52.38L20.7254 56.25"
        stroke="#006CF9"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

