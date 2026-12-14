"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface HalomotButtonProps {
  inscription: string;
  onClick?: () => void;
  href?: string;
  fillWidth?: boolean;
  fixedWidth?: string;
  gradient?: string;
  backgroundColor?: string;
  textColor?: string;
  hoverTextColor?: string;
  outerBorderRadius?: string;
  innerBorderRadius?: string;
  icon?: React.ReactNode;
}

export const HalomotButton: React.FC<HalomotButtonProps> = ({
  inscription,
  onClick,
  href,
  fillWidth = false,
  fixedWidth,
  gradient = "linear-gradient(135deg, #2563EB 0%, #3B82F6 55%, #0EA5E9 100%)",
  backgroundColor = "#0F172A",
  textColor = "#FFFFFF",
  hoverTextColor = "#FFFFFF",
  outerBorderRadius = "11px",
  innerBorderRadius = "9.5px",
  icon,
}) => {
  const [hovered, setHovered] = useState(false);

  const outerStyle: React.CSSProperties = {
    display: "inline-flex",
    width: fillWidth ? "100%" : fixedWidth ? fixedWidth : "auto",
    padding: "1.5px",
    borderRadius: outerBorderRadius,
    backgroundImage: gradient,
    textDecoration: "none",
    cursor: "pointer",
    border: 0,
    transition: "transform 0.18s ease, box-shadow 0.2s ease",
    boxShadow: hovered
      ? "0 10px 24px -6px rgba(37, 99, 235, 0.35)"
      : "0 4px 12px -4px rgba(15, 23, 42, 0.12)",
    transform: hovered ? "translateY(-1px)" : "translateY(0)",
  };

  const innerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
    padding: "12px 20px",
    borderRadius: innerBorderRadius,
    backgroundColor: hovered ? "transparent" : backgroundColor,
    color: hovered ? hoverTextColor : textColor,
    fontSize: "13.5px",
    fontWeight: 700,
    letterSpacing: "-0.01em",
    transition: "background-color 0.2s ease, color 0.2s ease",
    whiteSpace: "nowrap",
  };

  const inner = (
    <span style={innerStyle}>
      <span>{inscription}</span>
      {icon}
    </span>
  );

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          onClick={onClick}
          style={outerStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        style={outerStyle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      style={outerStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {inner}
    </button>
  );
};

export default HalomotButton;
