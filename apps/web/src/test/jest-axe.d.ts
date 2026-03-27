declare module "jest-axe" {
  type AxeViolation = {
    id: string;
  };

  type AxeResults = {
    violations: AxeViolation[];
  };

  function axe(
    container: Element | DocumentFragment,
    options?: unknown,
  ): Promise<AxeResults>;

  export { axe };
}
