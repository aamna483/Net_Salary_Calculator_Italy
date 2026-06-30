import { createElement, type HTMLAttributes } from "react";
import { toHeadingCase } from "@/lib/heading-case";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingProps = Omit<HTMLAttributes<HTMLHeadingElement>, "children"> & {
  level: HeadingLevel;
  children: string;
};

export function Heading({ level, children, ...props }: HeadingProps) {
  return createElement(`h${level}`, props, toHeadingCase(children));
}
