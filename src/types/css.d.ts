// Allow importing plain .css files in TypeScript
declare module '*.css' {
  const content: { [className: string]: string } | string;
  export default content;
}
